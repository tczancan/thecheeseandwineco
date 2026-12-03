# Renders print/out/*.html to PDFs in public/ (run after `node print/build.mjs`).
import asyncio, pathlib, sys
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
JOBS = [
    ('the-christmas-board.html', 'public/guides/the-christmas-board-tcwc-2026.pdf'),
    ('label-cheat-sheet.html', 'public/rewards/label-cheat-sheet-k7q2.pdf'),
    ('fridge-chart.html', 'public/rewards/fridge-chart-m4x9.pdf'),
]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg = await b.new_page()
        for src, out in JOBS:
            await pg.goto((ROOT / 'print/out' / src).as_uri()); await pg.wait_for_timeout(500)
            await pg.evaluate('document.fonts.ready')
            o = ROOT / out; o.parent.mkdir(parents=True, exist_ok=True)
            await pg.pdf(path=str(o), prefer_css_page_size=True, print_background=True)
            print(out, o.stat().st_size)
        await b.close()
asyncio.run(main())
