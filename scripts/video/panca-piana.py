"""Crea il video 3D originale della panca piana (modello MakeHuman CC0, render Blender).

Uso:  python panca-piana.py <cartella-makehuman> <cartella-fotogrammi> [--prova 0,45] [--scala 50]
La cartella MakeHuman contiene base.obj, default.mhskel, default_weights.mhw e i .target
indicati in TARGET (vedi README.md). Coordinate: metri, Z in alto, testa verso +Y.
"""
import json
import math
import os
import shutil
import sys

import bpy  # prima di bmesh: lo rende disponibile
import bmesh
import numpy as np
from mathutils import Matrix, Quaternion, Vector

MH, USCITA = sys.argv[1], sys.argv[2]
OPZ = dict(zip(sys.argv[3::2], sys.argv[4::2]))
FPS, GIU, FERMO, SU, TOP = 30, 48, 6, 34, 8  # durata delle fasi, in fotogrammi
TOT = GIU + FERMO + SU + TOP
TARGET = [
    ('caucasian-male-young.target', 1.0),
    ('universal-male-young-maxmuscle-averageweight.target', 1.0),
    ('universal-male-young-averagemuscle-averageweight.target', 0.0),
    ('male-young-maxmuscle-averageweight-idealproportions.target', 0.6),
]
PANCA_H = 0.44
PRESA = 0.335         # mezza distanza tra le mani
R_BARRA = 0.0145

# ---------------------------------------------------------------- modello
verts, facce, gruppo = [], [], None
for riga in open(os.path.join(MH, 'base.obj')):
    p = riga.split()
    if not p:
        continue
    if p[0] == 'v':
        verts.append([float(x) for x in p[1:4]])
    elif p[0] == 'g':
        gruppo = p[1]
    elif p[0] == 'f':
        facce.append((gruppo, [int(x.split('/')[0]) - 1 for x in p[1:]]))
V = np.array(verts)
for nome, peso in TARGET:
    for riga in open(os.path.join(MH, nome)):
        p = riga.split()
        if len(p) == 4 and not riga.startswith('#'):
            V[int(p[0])] += peso * np.array([float(x) for x in p[1:]])
V = np.stack([V[:, 0], -V[:, 2], V[:, 1]], 1) * 0.1  # in piedi, guarda -Y

sk = json.load(open(os.path.join(MH, 'default.mhskel')))
pesi = json.load(open(os.path.join(MH, 'default_weights.mhw')))['weights']
giunto = {n: Vector(V[i].mean(0)) for n, i in sk['joints'].items()}
testa = {b: giunto[d['head']] for b, d in sk['bones'].items()}
coda = {b: giunto[d['tail']] for b, d in sk['bones'].items()}
padre = {b: d['parent'] for b, d in sk['bones'].items()}
ordine = []
while len(ordine) < len(padre):
    ordine += [b for b in padre if b not in ordine and (padre[b] is None or padre[b] in ordine)]

# ---------------------------------------------------------------- posa
RADICE = Quaternion((1, 0, 0), -math.pi / 2)  # da in piedi a sdraiato
schiena = [i for g, f in facce if g == 'body' for i in f
           if abs(V[i, 0]) < 0.12 and testa['spine05'].z < V[i, 2] < testa['clavicle.L'].z]
BASE = Vector((0, 0, PANCA_H + V[schiena, 1].max() - 0.008))
ORIGINE = Vector((0, testa['spine02'].y * 0, testa['spine02'].z))


def telaio(d, n):
    """Rotazione con asse X = d e asse Z ~ n."""
    x = d.normalized()
    y = n.cross(x).normalized()
    return Matrix((x, y, x.cross(y))).transposed().to_quaternion()


def allinea(d0, n0, d1, n1):
    return telaio(d1, n1) @ telaio(d0, n0).inverted()


def due_ossa(a, c, l1, l2, polo):
    """Gomito/ginocchio tra a e c, piegato verso `polo`."""
    ac = c - a
    d = min(ac.length, (l1 + l2) * 0.9985)
    u = ac.normalized()
    p = (polo - u * polo.dot(u)).normalized()
    x = (l1 * l1 - l2 * l2 + d * d) / (2 * d)
    return a + u * x + p * math.sqrt(max(l1 * l1 - x * x, 0))


def misto(a, b, t):
    return Quaternion(a).slerp(b, t)


def posa(k):
    """k = 1 braccia distese, k = 0 bilanciere al petto. Ritorna {osso: (testa, rotazione)}, barra."""
    R, T = {}, {}
    # traiettoria ad arco: dal petto (piu' verso i piedi) a sopra le spalle
    petto = ORIGINE.z
    spalla_z = testa['upperarm01.L'].z - petto
    barra = Vector((0, 0, 0))
    barra.y = (spalla_z - 0.135) + 0.125 * (1 - (1 - k) ** 1.6)
    barra.z = Z_PETTO + (Z_TOP - Z_PETTO) * k
    arco = {'spine05': 0, 'spine04': -3, 'spine03': -5, 'spine02': -3, 'spine01': 3, 'neck01': 7, 'neck02': 6, 'neck03': 4, 'head': 2}
    somma = 0

    def figlio(b):
        p = padre[b]
        T[b] = T[p] + R[p] @ (testa[b] - testa[p]) if p else BASE + RADICE @ (testa[b] - ORIGINE)

    for b in ordine:
        figlio(b)
        if b in R:
            continue
        lato = b[-1] if b[-2:] in ('.L', '.R') else ''
        s = 1 if lato == 'L' else -1
        nome = b[:-2] if lato else b
        if b in arco:
            somma += arco[b]
            R[b] = Quaternion((1, 0, 0), math.radians(-somma)) @ RADICE
        elif padre[b] is None:
            R[b] = RADICE.copy()
        elif nome == 'upperleg01':
            anca = T[b]
            g0, c0 = testa[f'lowerleg01.{lato}'], testa[f'foot.{lato}']
            l1, l2 = (g0 - testa[b]).length, (c0 - g0).length
            piede = Vector((s * 0.30, anca.y - 0.40, 0.088))
            gin = due_ossa(anca, piede, l1, l2, Vector((s * 0.35, -0.5, 1)))
            asse = Vector((-1, 0, 0))
            n1 = (gin - anca).cross(piede - gin)
            if n1.dot(asse) < 0:
                n1 = -n1
            R[b] = R[f'upperleg02.{lato}'] = allinea(g0 - testa[b], asse, gin - anca, n1)
            R[f'lowerleg01.{lato}'] = R[f'lowerleg02.{lato}'] = allinea(c0 - g0, asse, piede - gin, n1)
            # piede piatto a terra, punta un po' in fuori (in piedi guarda gia' -Y)
            R[f'foot.{lato}'] = Quaternion((0, 0, 1), s * math.radians(14))
        elif nome == 'clavicle':
            # scapole strette: spalle indietro (verso la panca), un filo avanti in alto
            R[b] = Quaternion((0, 1, 0), s * math.radians(9 - 5 * k)) @ R[padre[b]]
        elif nome == 'upperarm01':
            sp = T[b]
            g0, p0 = testa[f'lowerarm01.{lato}'], testa[f'wrist.{lato}']
            m0 = testa[f'finger3-1.{lato}']
            l1, l2 = (g0 - testa[b]).length, (p0 - g0).length
            # mano: nocche in alto e un po' verso la testa, pollice verso l'interno
            dm = Vector((0, 0.30, 1)).normalized()
            pollice = Vector((-s, 0, 0))
            palmo = Vector((0, -1, 0.30)).normalized()
            lm = (m0 - p0).length
            polso = barra + Vector((s * PRESA, 0, 0)) - dm * lm * 0.80 - palmo * (R_BARRA + 0.017)
            POLSO[lato] = polso
            gom = due_ossa(sp, polso, l1, l2, Vector((s * 1.0, -0.50, -0.70)))
            n0 = (g0 - testa[b]).cross(p0 - g0)
            n1 = (gom - sp).cross(polso - gom)
            RB = allinea(g0 - testa[b], n0, gom - sp, n1)
            # la spalla prende solo parte della torsione
            liscia = (R[padre[b]] @ (g0 - testa[b])).rotation_difference(gom - sp) @ R[padre[b]]
            R[b] = misto(liscia, RB, 0.55)
            # mantiene l'osso sulla direzione giusta dopo la mescolanza
            R[b] = (R[b] @ (g0 - testa[b])).rotation_difference(gom - sp) @ R[b]
            R[f'upperarm02.{lato}'] = RB
            RA = allinea(p0 - g0, n0, polso - gom, n1)
            i0, m5 = testa[f'finger2-1.{lato}'], testa[f'finger5-1.{lato}']
            RM = allinea(m0 - p0, i0 - m5, dm, pollice)
            # pronazione distribuita sull'avambraccio
            RMA = (RM @ (p0 - g0)).rotation_difference(polso - gom) @ RM
            R[f'lowerarm01.{lato}'] = misto(RA, RMA, 0.25)
            R[f'lowerarm02.{lato}'] = misto(RA, RMA, 0.75)
            R[f'wrist.{lato}'] = RM
            for d in '2345':
                for j, ang in zip('123', (62, 148, 215)):
                    f = f'finger{d}-{j}.{lato}'
                    v = RM @ (coda[f] - testa[f])
                    R[f] = Quaternion((1, 0, 0), math.radians(ang + 90) - math.atan2(v.z, v.y)) @ RM
            for j, v in zip('123', ((-.50 * s, -.62, .45), (.05 * s, -1.0, -.10), (.45 * s, -.55, .65))):
                f = f'finger1-{j}.{lato}'
                R[f] = (RM @ (coda[f] - testa[f])).rotation_difference(Vector(v)) @ RM
        else:
            R[b] = R[padre[b]].copy()
    return T, R, barra


Z_PETTO = Z_TOP = 0.0  # calcolati sotto
POLSO = {}

# ---------------------------------------------------------------- scena
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene


def materiale(nome, colore, ruvido=0.5, metallo=0.0):
    m = bpy.data.materials.new(nome)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*colore, 1)
    b.inputs['Roughness'].default_value = ruvido
    b.inputs['Metallic'].default_value = metallo
    return m


def oggetto(nome, v, f, mat, liscio=True):
    me = bpy.data.meshes.new(nome)
    me.from_pydata([tuple(x) for x in v], [], f)
    me.materials.append(mat)
    o = bpy.data.objects.new(nome, me)
    sc.collection.objects.link(o)
    if liscio:
        me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    return o


pelle = materiale('pelle', (0.33, 0.35, 0.40), 0.55)
stoffa = materiale('stoffa', (0.025, 0.035, 0.075), 0.85)
scarpa = materiale('scarpa', (0.05, 0.07, 0.16), 0.6)
acciaio = materiale('acciaio', (0.62, 0.64, 0.68), 0.28, 1.0)
telaio_mat = materiale('telaio', (0.045, 0.05, 0.065), 0.45, 0.3)
imbottito = materiale('imbottitura', (0.03, 0.035, 0.05), 0.5)
gomma = materiale('gomma', (0.02, 0.022, 0.028), 0.55)
blu = materiale('blu', (0.045, 0.10, 0.85), 0.45)
terra = materiale('terra', (0.80, 0.82, 0.88), 0.9)

arm = bpy.data.objects.new('scheletro', bpy.data.armatures.new('scheletro'))
sc.collection.objects.link(arm)
bpy.context.view_layer.objects.active = arm
bpy.ops.object.mode_set(mode='EDIT')
for b in ordine:
    o = arm.data.edit_bones.new(b)
    o.head = testa[b]
    o.tail = coda[b] if (coda[b] - testa[b]).length > 1e-4 else testa[b] + Vector((0, 0, .01))
    if padre[b]:
        o.parent = arm.data.edit_bones[padre[b]]
bpy.ops.object.mode_set(mode='OBJECT')


def vestito(nome, filtro, mat, gonfia=0.0, denso=1, tagli=(), spesso=0.0):
    """Oggetto con le facce scelte, pesi dello scheletro e suddivisione."""
    scelte = [f for g, f in facce if filtro(g, f)]
    usati = sorted({i for f in scelte for i in f})
    idx = {v: n for n, v in enumerate(usati)}
    o = oggetto(nome, V[usati], [[idx[i] for i in f] for f in scelte], mat)
    for b, lista in pesi.items():
        g = o.vertex_groups.new(name=b)
        for v, w in lista:
            if v in idx:
                g.add([idx[v]], w, 'REPLACE')
    bpy.context.view_layer.objects.active = o
    if denso:
        m = o.modifiers.new('denso', 'SUBSURF')
        m.levels = denso
        bpy.ops.object.modifier_apply(modifier='denso')
    if tagli:  # orli netti: (quota, +1 tiene sotto / -1 tiene sopra)
        bm = bmesh.new()
        bm.from_mesh(o.data)
        for z, verso in tagli:
            bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, z),
                                   plane_no=(0, 0, verso), clear_outer=True)
        bm.to_mesh(o.data)
        bm.free()
    if gonfia:
        norm = np.zeros(len(o.data.vertices) * 3)
        o.data.vertices.foreach_get('normal', norm)
        co = np.zeros_like(norm)
        o.data.vertices.foreach_get('co', co)
        o.data.vertices.foreach_set('co', co + norm * gonfia)
    m = o.modifiers.new('scheletro', 'ARMATURE')
    m.object = arm
    if spesso:
        m = o.modifiers.new('spesso', 'SOLIDIFY')
        m.thickness = spesso
        m.offset = 1
    return o


centro = {id(f): V[f].mean(0) for _, f in facce}
z_vita = testa['spine05'].z + 0.02
z_orlo = testa['upperleg01.L'].z * 0.45 + testa['lowerleg01.L'].z * 0.55
z_cav = testa['foot.L'].z + 0.035
corpo = vestito('corpo', lambda g, f: g in ('body', 'helper-l-eye', 'helper-r-eye') and centro[id(f)][2] > z_cav - 0.03, pelle, denso=2)
pantaloni = vestito('pantaloni', lambda g, f: g == 'helper-tights' and z_orlo - .06 < centro[id(f)][2] < z_vita + .06 and abs(centro[id(f)][0]) < .3, stoffa, 0.005, 2,
                    ((z_vita, 1), (z_orlo, -1)), 0.003)
scarpe = vestito('scarpe', lambda g, f: g == 'helper-tights' and centro[id(f)][2] < z_cav + .06, scarpa, 0.007, 2, ((z_cav, 1),), 0.004)

# --- muscoli accesi: maschere disegnate sulla posa di riposo
n = len(corpo.data.vertices)
co = np.zeros(n * 3); corpo.data.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
no = np.zeros(n * 3); corpo.data.vertices.foreach_get('normal', no); no = no.reshape(-1, 3)


def gradino(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def dentro(poli, px, pz, sfuma):
    """Maschera di un poligono con bordo sfumato."""
    P = np.array(poli)
    dist = np.full(len(px), 9.0)
    interno = np.zeros(len(px), bool)
    for (x1, z1), (x2, z2) in zip(P, np.roll(P, -1, 0)):
        dx, dz = x2 - x1, z2 - z1
        t = np.clip(((px - x1) * dx + (pz - z1) * dz) / (dx * dx + dz * dz), 0, 1)
        dist = np.minimum(dist, np.hypot(px - x1 - t * dx, pz - z1 - t * dz))
        interno ^= ((z1 > pz) != (z2 > pz)) & (px < dx * (pz - z1) / (dz + 1e-12) + x1)
    return gradino(-sfuma, sfuma, np.where(interno, dist, -dist))


ax = np.abs(co[:, 0])
sp, go = testa['upperarm01.L'], testa['lowerarm01.L']
cl = testa['clavicle.L']
H = sp.z  # quota delle spalle
petto_poli = [(0.010, H - .005), (0.06, H + .012), (sp.x - .045, H + .018), (sp.x - .015, H - .020),
              (sp.x - .002, H - .060), (sp.x - .020, H - .105), (sp.x - .045, H - .150),
              (0.095, H - .178), (0.045, H - .172), (0.010, H - .150)]


def curva(poli, passi=8):
    """Catmull-Rom chiusa: toglie gli spigoli al poligono."""
    P, esce = np.array(poli), []
    for i in range(len(P)):
        a, b, c, d = P[i - 1], P[i], P[(i + 1) % len(P)], P[(i + 2) % len(P)]
        for t in np.arange(passi) / passi:
            esce.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    return esce


petto = dentro(curva(petto_poli), ax, co[:, 2], .007) * gradino(.05, -.15, no[:, 1])
# braccio: coordinata lungo l'omero e angolo attorno
u = (go - sp).normalized()
pu = np.array(u)
rel = np.stack([ax, co[:, 1], co[:, 2]], 1) - np.array(sp)
lungo = rel @ pu / (go - sp).length
rad = rel - np.outer(rel @ pu, pu)
dist_asse = np.linalg.norm(rad, axis=1)
dietro = np.array(Vector((0, 1, 0)) - u * u.y); dietro /= np.linalg.norm(dietro)
fuori = np.cross(dietro, pu)
if fuori[0] < 0:
    fuori = -fuori
ang = np.degrees(np.arctan2(rad @ fuori, rad @ dietro))  # 0 = dietro, 90 = fuori, 180 = davanti
vicino = gradino(.11, .085, dist_asse)
apertura = 84 * np.sqrt(np.clip(1 - ((lungo - .52) / .46) ** 2, 0, 1))  # affusolato alle due estremita'
tric = gradino(-9, 9, apertura - np.abs(ang - 4)) * gradino(.04, .14, lungo) * vicino
delt = gradino(-.34, -.22, lungo) * gradino(.50, .34, lungo + np.abs(ang - 125) / 400) * gradino(64, 46, np.abs(ang - 128)) * vicino * (1 - petto)
for nome, m in (('primario', petto), ('secondario', np.maximum(tric, delt))):
    a = corpo.data.attributes.new(nome, 'FLOAT', 'POINT')
    a.data.foreach_set('value', m.astype(np.float32))

nt = pelle.node_tree
bs = nt.nodes['Principled BSDF']
col = (0.33, 0.35, 0.40, 1)
prec = None
for nome, c in (('secondario', (0.95, 0.36, 0.08, 1)), ('primario', (0.78, 0.035, 0.04, 1))):
    at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = nome
    mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'
    nt.links.new(at.outputs['Fac'], mx.inputs[0])
    if prec:
        nt.links.new(prec, mx.inputs[6])
    else:
        mx.inputs[6].default_value = col
    mx.inputs[7].default_value = c
    prec = mx.outputs[2]
nt.links.new(prec, bs.inputs['Base Color'])

# quote della barra: sfiora il petto in basso, braccia quasi distese in alto
T0, R0, _ = posa(0.0)
pz = [(T0['spine02'] + R0['spine02'] @ (Vector(c) - testa['spine02'])).z
      for c in co if abs(c[0]) < .22 and abs(c[2] - (H - .135)) < .045]
Z_PETTO = max(pz) + R_BARRA + 0.004
braccio = (go - sp).length + (testa['wrist.L'] - go).length
Z_TOP = Z_PETTO + 0.3
for _ in range(6):  # alza la barra finche' il braccio e' quasi disteso
    T1, _r, _b = posa(1.0)
    s1, p1 = T1['upperarm01.L'], POLSO['L']
    Z_TOP += s1.z + math.sqrt((braccio * 0.992) ** 2 - (p1.x - s1.x) ** 2 - (p1.y - s1.y) ** 2) - p1.z

# ---------------------------------------------------------------- attrezzi


def scatola(nome, dim, pos, mat, smusso=0.01):
    bpy.ops.mesh.primitive_cube_add(size=1, location=pos)
    o = bpy.context.object
    o.name = nome
    o.scale = dim
    bpy.ops.object.transform_apply(location=False, rotation=False)
    m = o.modifiers.new('s', 'BEVEL'); m.width = smusso; m.segments = 4
    o.data.materials.append(mat)
    o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons))
    return o


def cilindro(nome, r, l, x, mat, smusso=0.0, su=None):
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=r, depth=l, location=(x, 0, 0), rotation=(0, math.pi / 2, 0))
    o = bpy.context.object
    o.data.materials.append(mat)
    o.data.polygons.foreach_set('use_smooth', [len(p.vertices) == 4 for p in o.data.polygons])
    if smusso:
        m = o.modifiers.new('s', 'BEVEL'); m.width = smusso; m.segments = 4; m.limit_method = 'ANGLE'
    o.parent = su
    return o


y_testa = (T0['head']).y + 0.16
y_anca = T0['upperleg01.L'].y
lung = y_testa - y_anca + 0.13
scatola('seduta', (0.29, lung, 0.07), (0, (y_testa + y_anca - 0.13) / 2, PANCA_H - 0.035), imbottito, 0.022)
scatola('trave', (0.06, lung - .1, 0.06), (0, (y_testa + y_anca - .1) / 2, PANCA_H - 0.10), telaio_mat)
scatola('gamba', (0.06, 0.06, PANCA_H - .12), (0, y_anca + .03, (PANCA_H - .1) / 2), telaio_mat)
scatola('gamba2', (0.06, 0.06, PANCA_H - .12), (0, y_testa - .10, (PANCA_H - .1) / 2), telaio_mat)
scatola('base2', (0.06, .2, 0.05), (0, y_testa - .02, .20), telaio_mat)
scatola('base', (0.50, 0.07, 0.05), (0, y_anca + .03, .025), telaio_mat)
y_rack = y_testa - 0.05
Z_RACK = Z_TOP - 0.09
for s in (1, -1):
    scatola('montante', (0.06, 0.06, Z_RACK + .06), (s * .56, y_rack + .05, (Z_RACK + .06) / 2), telaio_mat)
    scatola('gancio', (0.05, 0.10, 0.025), (s * .56, y_rack - .015, Z_RACK - .03), acciaio, .006)
    scatola('dente', (0.05, 0.018, 0.06), (s * .56, y_rack - .062, Z_RACK - .008), acciaio, .006)
    scatola('piede', (0.07, 0.62, 0.05), (s * .56, y_rack - .1, .025), telaio_mat)
scatola('traversa', (1.12, 0.05, 0.05), (0, y_rack + .05, .20), telaio_mat)

bil = bpy.data.objects.new('bilanciere', None)
sc.collection.objects.link(bil)
cilindro('asta', R_BARRA, 1.34, 0, acciaio, su=bil)
for s in (1, -1):
    cilindro('manicotto', .025, .36, s * .84, acciaio, .003, bil)
    cilindro('collare', .036, .025, s * .665, acciaio, .004, bil)
    cilindro('disco', .225, .055, s * .710, gomma, .014, bil)
    cilindro('bordo', .150, .061, s * .710, blu, .006, bil)
    cilindro('mozzo', .055, .066, s * .710, acciaio, .004, bil)
    cilindro('disco2', .165, .040, s * .760, gomma, .010, bil)
    cilindro('fermo', .036, .03, s * .80, telaio_mat, .005, bil)

# pavimento infinito
oggetto('terra', [(-30, -30, 0), (30, -30, 0), (30, 30, 0), (-30, 30, 0)], [(0, 1, 2, 3)], terra, False)

# ---------------------------------------------------------------- animazione


def facile(t):
    return t * t * (3 - 2 * t)


def fase(f):
    f %= TOT
    if f < GIU:
        return 1 - facile(f / GIU)
    if f < GIU + FERMO:
        return 0.0
    if f < GIU + FERMO + SU:
        return facile((f - GIU - FERMO) / SU)
    return 1.0


riposo = {b: arm.data.bones[b].matrix_local.copy() for b in ordine}
for pb in arm.pose.bones:
    pb.rotation_mode = 'QUATERNION'


def applica(f):
    T, R, barra = posa(fase(f))
    M = {b: Matrix.Translation(T[b]) @ R[b].to_matrix().to_4x4() @ Matrix.Translation(-testa[b]) @ riposo[b] for b in ordine}
    for b in ordine:
        p = padre[b]
        rif = M[p] @ riposo[p].inverted() @ riposo[b] if p else riposo[b]
        arm.pose.bones[b].matrix_basis = rif.inverted() @ M[b]
    bil.location = barra


# ---------------------------------------------------------------- luci, camera, render
def luce(pos, verso, forza, lato, colore=(1, 1, 1)):
    l = bpy.data.lights.new('luce', 'AREA')
    l.energy, l.size, l.color = forza, lato, colore
    o = bpy.data.objects.new('luce', l)
    o.location = pos
    o.rotation_euler = (Vector(verso) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
    sc.collection.objects.link(o)


luce((2.6, -.6, 2.8), (0, 0, .6), 150, 1.1)
luce((-2.0, -3.0, 2.2), (0, 0, .8), 75, 2.5, (.85, .9, 1))
luce((-.8, 2.8, 2.6), (0, 0, .7), 70, 1.5)
w = bpy.data.worlds.new('mondo'); sc.world = w
w.use_nodes = True
w.node_tree.nodes['Background'].inputs[0].default_value = (.86, .89, 1, 1)
w.node_tree.nodes['Background'].inputs[1].default_value = .38

cam = bpy.data.objects.new('camera', bpy.data.cameras.new('camera'))
sc.collection.objects.link(cam)
sc.camera = cam
cam.data.lens = 40
pos, mira = Vector((1.95, -2.75, 3.00)), Vector((0.06, -.04, .67))
if '--camera' in OPZ:
    q = [float(x) for x in OPZ['--camera'].split(',')]
    pos, mira = Vector(q[:3]), Vector(q[3:6])
cam.location = pos
cam.rotation_euler = (mira - pos).to_track_quat('-Z', 'Y').to_euler()

sc.render.engine = 'CYCLES'
sc.cycles.samples = int(OPZ.get('--campioni', 40))
sc.cycles.use_denoising = True
sc.cycles.max_bounces = 4
sc.render.use_persistent_data = True
sc.render.resolution_x, sc.render.resolution_y = 1280, 720
sc.render.resolution_percentage = int(OPZ.get('--scala', 100))
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'None'
sc.view_settings.exposure = -0.7
sc.render.image_settings.file_format = 'PNG'
os.makedirs(USCITA, exist_ok=True)
quali = [int(x) for x in OPZ['--prova'].split(',')] if '--prova' in OPZ else range(TOT)
fatti = {}  # le pause hanno fotogrammi uguali: si copiano
for f in quali:
    file, k = os.path.join(USCITA, f'{f:03d}.png'), fase(f)
    if k in fatti:
        shutil.copy(fatti[k], file)
        continue
    applica(f)
    sc.render.filepath = fatti[k] = file
    bpy.ops.render.render(write_still=True)
