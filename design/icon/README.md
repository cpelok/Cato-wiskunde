# App-icoon Blokhut

Bron van de app-iconen in `site/icons/`. Dit staat buiten `site/` en komt dus niet online.

- `gen.py` maakt `blokhut.svg` (gewoon icoon) en `blokhut-maskable.svg` (hut kleiner, voor Android).
- PNG's maken op de Mac (zonder extra software):

```bash
python3 design/icon/gen.py design/icon/blokhut.svg design/icon/blokhut-maskable.svg
qlmanage -t -s 1024 -o /tmp design/icon/blokhut.svg design/icon/blokhut-maskable.svg
sips -s format png -z 512 512 /tmp/blokhut.svg.png --out site/icons/icon-512.png
sips -s format png -z 192 192 /tmp/blokhut.svg.png --out site/icons/icon-192.png
sips -s format png -z 180 180 /tmp/blokhut.svg.png --out site/icons/apple-touch-icon.png
sips -s format png -z 512 512 /tmp/blokhut-maskable.svg.png --out site/icons/icon-maskable-512.png
```

Daarna `CACHE` in `site/sw.js` ophogen.
