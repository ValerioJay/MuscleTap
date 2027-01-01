# Video degli esercizi

`panca-piana.py` crea i fotogrammi del video della panca piana. Serve Python 3.13.

```bash
python3.13 -m venv v && v/bin/pip install bpy==5.3.1
# dati MakeHuman (CC0), da makehuman/data nel commit a8bc2d5
B=https://raw.githubusercontent.com/makehumancommunity/makehuman/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data
mkdir mh && cd mh
for f in 3dobjs/base.obj rigs/default.mhskel rigs/default_weights.mhw \
  targets/macrodetails/caucasian-male-young.target \
  targets/macrodetails/universal-male-young-maxmuscle-averageweight.target \
  targets/macrodetails/universal-male-young-averagemuscle-averageweight.target \
  targets/macrodetails/proportions/male-young-maxmuscle-averageweight-idealproportions.target
do curl -O $B/$f; done; cd ..

# prova veloce di due fotogrammi, poi tutti
v/bin/python panca-piana.py mh prova --prova 0,50 --scala 50 --campioni 12
v/bin/python panca-piana.py mh fotogrammi --scala 75 --campioni 20

ffmpeg -framerate 30 -i fotogrammi/%03d.png -c:v libx264 -crf 21 -preset veryslow \
  -pix_fmt yuv420p -movflags +faststart -an ../../public/video/panca-piana.mp4
ffmpeg -i fotogrammi/020.png -vf scale=960:-1 -quality 80 ../../public/video/panca-piana.webp
```

Per un altro esercizio cambiano la funzione `posa()`, gli attrezzi e le maschere dei muscoli.
Poi si aggiunge l'id a `videoOriginali` in `src/lib/video.js`.
