#!/usr/bin/env python3
"""產生 claude.ai 版：把 data/ 和 js/ 的程式各合併成一個檔。
claude.ai 一個頁面最多放 512 個檔案，圖片愈來愈多，所以程式要合併。
用法：python3 tools/build-artifact.py <輸出資料夾>（發布時不用上傳沒有變動的圖片）"""
import pathlib, re, shutil, sys
root = pathlib.Path(__file__).resolve().parent.parent
if len(sys.argv) != 2:
    sys.exit(__doc__)
out = pathlib.Path(sys.argv[1])
if out.exists() and any(out.iterdir()):
    sys.exit(f'{out} 不是空的，請換一個資料夾')
html = (root/'index.html').read_text()
for d in ('data', 'js'):
    # 照 index.html 的載入順序合併，順序會影響同名名詞以哪一課為準
    tags = re.findall(rf'<script src="{d}/[^"]+"></script>\n', html)
    files = [re.search(r'src="([^"]+)"', t).group(1) for t in tags]
    (out/d).mkdir(parents=True, exist_ok=True)
    (out/d/'all.js').write_text('\n;\n'.join((root/f).read_text() for f in files))
    html = html.replace(tags[0], f'<script src="{d}/all.js"></script>\n')
    for t in tags[1:]:
        html = html.replace(t, '')
(out/'index.html').write_text(html)
for d in ('css', 'img'):
    shutil.copytree(root/d, out/d)
n = sum(p.is_file() for p in out.rglob('*'))
print('artifact ok', out, n, '個檔案（上限 512）')
