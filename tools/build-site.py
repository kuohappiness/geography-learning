#!/usr/bin/env python3
"""產生可放上 GitHub Pages 的網站版（多了 Google 登入）。用法：python3 tools/build-site.py <輸出資料夾>"""
import pathlib, shutil, sys
root = pathlib.Path(__file__).resolve().parent.parent
if len(sys.argv) != 2:
    sys.exit(__doc__)
site = pathlib.Path(sys.argv[1])
if site.exists() and any(site.iterdir()):
    sys.exit(f'{site} 不是空的，請換一個資料夾')
site.mkdir(parents=True, exist_ok=True)
html = (root/'index.html').read_text()
tag = '<script src="js/app.js"></script>'
assert html.count(tag) == 1
# app.js 最後會呼叫 cloudInit()，所以 google.js 要先載入；它只在被呼叫時才用到 app.js 的函式
html = html.replace(tag, '<script src="config.js"></script>\n<script src="js/google.js"></script>\n' + tag)
(site/'index.html').write_text(html)
for d in ('css', 'data', 'img', 'js'):
    shutil.copytree(root/d, site/d)
shutil.copy(root/'firebase-config.js', site/'config.js')
(site/'.nojekyll').write_text('')
print('site ok', site)
