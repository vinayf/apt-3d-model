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
        await pg.evaluate("localStorage.clear()")
        async def shot(theme, spawn, name, look=False):
            await pg.evaluate(f"__purva.change(()=>{{__purva.model.theme={theme}}})")
            await pg.evaluate(f"__purva.setMode('walk', {spawn})")
            if look: await pg.click('#lookBtn')
            await pg.wait_for_timeout(1500); await pg.screenshot(path=name)
            if look: await pg.click('#lookBtn')
        await shot("{wall:'B',floor:'F1'}", "{x:12.6,z:14.4,yaw:1.25,pitch:-.12}", 't1.png', look=True)
        await shot("{wall:'C',floor:'F2'}", "{x:29.5,z:14.6,yaw:-.55,pitch:-.15}", 't2.png')
        await shot("{wall:'B',floor:'F3'}", "{x:20.5,z:9.6,yaw:-1.2,pitch:-.15}", 't3.png')
        print(errs)
        await b.close()
asyncio.run(main())
