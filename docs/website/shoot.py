import sys, json
from playwright.sync_api import sync_playwright
base = "http://127.0.0.1:8765/"
jobs = json.loads(sys.argv[1])
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    for j in jobs:
        ctx = b.new_context(viewport={"width": j["w"], "height": j.get("h", 900)}, device_scale_factor=j.get("dpr", 1), reduced_motion="reduce")
        pg = ctx.new_page()
        errs = []
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("requestfailed", lambda r: errs.append("FAILED " + r.url))
        pg.goto(base + j["url"], wait_until="networkidle")
        for act in j.get("do", []):
            if act[0] == "click": pg.click(act[1])
            elif act[0] == "hover": pg.hover(act[1])
            elif act[0] == "check": pg.check(act[1])
            pg.wait_for_timeout(120)
        clip = j.get("clip")
        pg.screenshot(path="/tmp/shots/" + j["out"], full_page=j.get("full", False), clip=clip)
        ov = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        print(j["out"], "errors:", errs, "h-overflow:", ov, "height:", pg.evaluate("document.documentElement.scrollHeight"))
        ctx.close()
    b.close()
