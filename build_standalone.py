import base64, re, os

# project base = directory of this script
base = os.path.dirname(os.path.abspath(__file__))

# read source files
html = open(os.path.join(base, "index.html"), encoding="utf-8").read()
css  = open(os.path.join(base, "style.css"), encoding="utf-8").read()
data = open(os.path.join(base, "data.js"), encoding="utf-8").read()
appjs = open(os.path.join(base, "app.js"), encoding="utf-8").read()

# build base64 data URIs for images
imgs = {}
for f in os.listdir(os.path.join(base, "assets")):
    p = os.path.join(base, "assets", f)
    ext = f.rsplit(".", 1)[-1].lower()
    mime = "image/png" if ext == "png" else "image/jpeg"
    b = base64.b64encode(open(p, "rb").read()).decode()
    imgs["assets/" + f] = f"data:{mime};base64," + b

# replace asset references in css/js with data URIs
def sub_assets(s):
    for k, v in imgs.items():
        s = s.replace(k, v)
    return s

css   = sub_assets(css)
data  = sub_assets(data)
appjs = sub_assets(appjs)

# inline css: replace link tag
html = html.replace('<link rel="stylesheet" href="style.css">', "<style>\n" + css + "\n</style>")
# inline js: replace script tags
html = html.replace('<script src="data.js"></script>', "<script>\n" + data + "\n</script>")
html = html.replace('<script src="app.js"></script>', "<script>\n" + appjs + "\n</script>")
# replace any remaining asset path in inline html (hero bg etc.)
html = sub_assets(html)

out = os.path.join(base, "noox-standalone.html")
open(out, "w", encoding="utf-8").write(html)
print("written", out, round(os.path.getsize(out) / 1024, 1), "KB")
# sanity: ensure no leftover relative asset refs
leftover = re.findall(r'assets/[\w.]+', html)
print("leftover asset refs:", set(leftover))
