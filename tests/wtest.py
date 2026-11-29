import asyncio
from playwright.async_api import async_playwright
ROOT='/home/claude/purva3d/test/node_modules/three'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':1280,'height':760})
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        async def route(r):
            u=r.request.url
            if 'three@0.160.0/' in u: await r.fulfill(path=ROOT+'/'+u.split('three@0.160.0/')[1], content_type='application/javascript')
            elif 'fonts.g' in u: await r.abort()
            else: await r.continue_()
        await pg.route('**/*', route)
        await pg.goto('file:///home/claude/purva3d/index.html')
        await pg.wait_for_function('window.__purvaOK===true', timeout=60000)
        await pg.evaluate("__purva.setMode('walk', {x:12.6,z:14.4,yaw:1.25,pitch:-.12})")
        await pg.click('#lookBtn'); await pg.wait_for_timeout(500)
        await pg.check('#wlToggle')
        await pg.select_option('#lookPanel select >> nth=0', 'living') if False else None
        sels = pg.locator('#lookPanel select')
        n = await sels.count(); print('selects', n)
        await sels.nth(1).select_option('LV-3'); await pg.wait_for_timeout(300)
        await pg.locator('#lookPanel select').nth(2).select_option('limewash'); await pg.wait_for_timeout(300)
        await pg.locator('#lookPanel .sw[title=Sage]').click(); await pg.wait_for_timeout(1200)
        await pg.screenshot(path='w1.png')
        print(await pg.evaluate("JSON.stringify(__purva.model.walls)"))
        await pg.click('#lookBtn')
        await pg.evaluate("__purva.setMode('doll')"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='w2.png')
        await pg.evaluate("__purva.setMode('walk', {x:30,z:14.6,yaw:-.3,pitch:-.1})"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='w3.png')
        print(errs); await b.close()
asyncio.run(main())
