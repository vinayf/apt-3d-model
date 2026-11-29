import asyncio, json
from playwright.async_api import async_playwright
ROOT='/home/claude/purva3d/test/node_modules/three'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':800,'height':500})
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three@0.160.0/' in u: await r.fulfill(path=ROOT+'/'+u.split('three@0.160.0/')[1], content_type='application/javascript')
            elif 'fonts.g' in u: await r.abort()
            else: await r.continue_()
        await pg.route('**/*', route)
        await pg.goto('file:///home/claude/purva3d/index.html')
        await pg.wait_for_function('window.__purvaOK===true', timeout=60000)
        import_json=0
        print("\n".join(f"{w['id']:6} {w['room']:8} {w['side']} {w['a0']:.1f}-{w['a1']:.1f}" for w in await pg.evaluate("__purva.WALLS")))
        print(errs)
        await b.close()
asyncio.run(main())
