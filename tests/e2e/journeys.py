"""
End-to-end journeys (Playwright for Python). Run against `next dev` started with
LETTERS_PREVIEW_KEY=test:   python3 tests/e2e/journeys.py http://localhost:3000
Dev-only ?simulate= is used to control the clock; production ignores it.
"""
import asyncio, sys, os, subprocess
from playwright.async_api import async_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000"
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
results = []

def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))
    print(("PASS " if ok else "FAIL ") + name + (f"  ({detail})" if detail else ""), flush=True)

async def js_click(pg, sel):
    await pg.locator(sel).first.evaluate("e => e.dispatchEvent(new MouseEvent('click', {bubbles: true, cancelable: true}))")

async def open_site(pg):
    await pg.goto(f"{BASE}/?simulate=after&preview=test", wait_until="networkidle"); await pg.wait_for_timeout(1200)
    await pg.click("text=Open Your Birthday Gift"); await pg.wait_for_timeout(5500)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        errors = []
        def watch(pg):
            pg.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
            pg.on("console", lambda m: m.type == "error" and "503" not in m.text and "423" not in m.text and errors.append(m.text))

        # A — before the birthday → controlled countdown → midnight → gift
        ctx = await b.new_context(viewport={"width": 1280, "height": 800}); pg = await ctx.new_page(); watch(pg)
        await pg.goto(f"{BASE}/?simulate=6", wait_until="networkidle"); await pg.wait_for_timeout(1000)
        check("A1 countdown shows before midnight", await pg.is_visible("text=Something beautiful is about to begin"))
        check("A2 no nav or birthday content before midnight", not await pg.is_visible("nav[aria-label=Main]") and await pg.locator("text=Happy 24th Birthday, Bhavishya!").count() == 0)
        await pg.wait_for_timeout(10000)
        check("A3 transition at target without refresh", await pg.is_visible("text=It's your day, Bhavishya!"))
        await pg.click("text=Open Your Birthday Gift"); await pg.wait_for_timeout(5500)
        check("A4 gift opens into the site", await pg.is_visible("#hero-title"))
        await ctx.close()

        # B — after midnight: skips countdown, refresh returns to gift
        ctx = await b.new_context(viewport={"width": 1280, "height": 800}); pg = await ctx.new_page(); watch(pg)
        await pg.goto(f"{BASE}/?simulate=after&preview=test", wait_until="networkidle"); await pg.wait_for_timeout(1000)
        check("B1 after midnight skips the countdown", await pg.is_visible("text=Open Your Birthday Gift") and await pg.locator("text=Something beautiful is about to begin").count() == 0)
        await pg.reload(wait_until="networkidle"); await pg.wait_for_timeout(800)
        check("B2 refresh after midnight still shows the gift", await pg.is_visible("text=Open Your Birthday Gift"))
        await pg.click("text=Open Your Birthday Gift"); await pg.wait_for_timeout(5500)
        check("B3 24th greeting + pet names", await pg.is_visible("text=my Baby, my Papa, my Shuttu, my Kutti, my Kanmani") and "24th" in (await pg.inner_text("#hero-title")))
        nodes = await pg.evaluate("document.querySelectorAll('*').length")
        check("B4 initial DOM is light (lazy scenes)", nodes < 9000, f"{nodes} nodes")
        await js_click(pg, "button:has-text('Blow them all out')"); await pg.wait_for_timeout(900)
        check("B5 cake wish appears", await pg.is_visible("text=Whatever you wished for"))
        await js_click(pg, "[aria-label='Bloom flower 2']"); await pg.wait_for_timeout(1200)
        check("B6 wish garden blooms", await pg.is_visible("text=Another wish"))
        for nid in ["birthday", "story", "reasons", "letters", "future", "surprise"]:
            await pg.evaluate(f"document.querySelector('a[href=\"#{nid}\"]').click()"); await pg.wait_for_timeout(2200)  # smooth scroll
            top = await pg.evaluate(f"Math.round(document.getElementById('{nid}').getBoundingClientRect().top)")
            check(f"B7 nav link #{nid} scrolls to its section", -40 < top < 140, f"top={top}")

        # C — story film
        await js_click(pg, "button:has-text('Watch it like a film')"); await pg.wait_for_timeout(600)
        await js_click(pg, "button:has-text('Play story')"); await pg.wait_for_timeout(2500)
        check("C1 film plays chapter 1 title", await pg.is_visible("text=Before We Knew What Was Coming"))
        await js_click(pg, "[aria-label='Pause']"); t1 = await pg.inner_text("[role=dialog] p.truncate"); await pg.wait_for_timeout(7000); t2 = await pg.inner_text("[role=dialog] p.truncate")
        check("C2 pause holds the film", t1 == t2)
        for _ in range(2): await js_click(pg, "[aria-label='Next chapter']"); await pg.wait_for_timeout(300)
        check("C3 next chapter → Republic Day", "The Words That Changed Everything" in await pg.inner_text("[role=dialog] p.truncate"))
        await js_click(pg, "[aria-label='Previous chapter']"); await pg.wait_for_timeout(300)
        check("C4 previous chapter works", "The First Glances" in await pg.inner_text("[role=dialog] p.truncate"))
        await js_click(pg, "[aria-label='Skip the film']"); await pg.wait_for_timeout(600)
        check("C5 skip closes the film", await pg.locator("[aria-label='The Story of Us — film mode']").count() == 0)
        broken = await pg.evaluate("Array.from(document.images).filter(i => i.complete && i.naturalWidth === 0).length")
        check("C6 no broken images", broken == 0, f"{broken} broken")

        # D — letter: envelope, read, copy, print layout
        await pg.evaluate("document.getElementById('letter').scrollIntoView()"); await pg.wait_for_timeout(2000)
        await js_click(pg, "#letter button:has-text('Turn it over')"); await pg.wait_for_timeout(1300)
        await js_click(pg, "#letter button:has-text('Break the seal')"); await pg.wait_for_timeout(6500)
        check("D1 envelope opens into the full letter", await pg.is_visible("text=With all my love,"))
        await js_click(pg, "button:has-text('Receive Your Letter')"); await pg.wait_for_timeout(1200)
        await ctx.grant_permissions(["clipboard-read", "clipboard-write"])
        await js_click(pg, "button:has-text('Copy text')"); await pg.wait_for_timeout(500)
        clip = await pg.evaluate("navigator.clipboard.readText().catch(() => '')")
        check("D2 copy puts the letter on the clipboard", "My dearest Bhavishya" in clip)
        await pg.evaluate("window.print = () => {}"); await js_click(pg, "button:has-text('Print')"); await pg.wait_for_timeout(500)
        await pg.emulate_media(media="print"); pdf = "/tmp/print-letter.pdf"; await pg.pdf(path=pdf, format="A4"); await pg.emulate_media(media="screen")
        txt = subprocess.run(["pdftotext", pdf, "-"], capture_output=True, text=True).stdout
        check("D3 print layout contains only the letter", "My dearest Bhavishya" in txt and "Open Your Birthday Gift" not in txt and "100 Little Reasons" not in txt)

        # E — 100 reasons + persistence
        await pg.evaluate("document.getElementById('lantern-lake').scrollIntoView()"); await pg.wait_for_timeout(600)
        await js_click(pg, "[aria-label='Light lantern 2']"); await pg.wait_for_timeout(1500)
        check("E1 a lantern reveals its reason", await pg.is_visible("text=Reason No. 2"))
        await js_click(pg, "[role=dialog] button:has-text('Add to favourites')"); await pg.wait_for_timeout(300)
        await pg.keyboard.press("Escape"); await pg.wait_for_timeout(400)
        await js_click(pg, "button:has-text('Surprise Me')"); await pg.wait_for_timeout(1500)
        check("E2 Surprise Me reveals a reason", await pg.locator("[role=dialog] >> text=Reason No.").count() > 0)
        await pg.keyboard.press("Escape"); await pg.wait_for_timeout(300)
        lit = await pg.evaluate("JSON.parse(localStorage.getItem('bhavishya-lanterns')||'{}')")
        check("E3 progress + favourites stored", len(lit.get("lit", [])) >= 2 and "way-you-are:1" in lit.get("favs", []))

        # F — bucket list (local mode; live mode BLOCKED without Supabase)
        await pg.evaluate("document.getElementById('dreams').scrollIntoView()"); await pg.wait_for_timeout(500)
        await js_click(pg, "button:has-text('Pin a new dream')"); await pg.wait_for_timeout(400)
        await pg.fill("#d-title", "E2E dream"); await js_click(pg, "button:has-text('Pin it to our world')"); await pg.wait_for_timeout(500)
        check("F1 create", await pg.locator("text=E2E dream").count() == 1)
        await js_click(pg, "[aria-label='Edit “E2E dream”']"); await pg.wait_for_timeout(400)
        await pg.fill("#d-title", "E2E dream (edited)"); await js_click(pg, "button:has-text('Save changes')"); await pg.wait_for_timeout(500)
        check("F2 edit", await pg.locator("text=E2E dream (edited)").count() == 1)

        # G — letters (preview key) + H finale/feedback, then refresh persistence checks
        await pg.evaluate("document.getElementById('letters').scrollIntoView()"); await pg.wait_for_timeout(1200)
        await js_click(pg, "[aria-label^='Open letter 5']"); await pg.wait_for_timeout(1500)
        check("G1 letter 5 opens (preview)", await pg.is_visible("text=Letter 5 of 8"))
        await pg.keyboard.press("Escape")
        await pg.evaluate("document.getElementById('surprise').scrollIntoView()"); await pg.wait_for_timeout(500)
        await js_click(pg, "button:has-text('Begin the final chapter')"); await pg.wait_for_timeout(2000)
        check("H1 finale starts (looking back)", await pg.is_visible("text=Looking back"))
        await js_click(pg, "#surprise button:has-text('Skip to the letter')"); await pg.wait_for_timeout(2500)
        check("H2 final letter shows", await pg.is_visible("text=I would still choose you. Every time."))
        await js_click(pg, "button:has-text('One last thing')"); await pg.wait_for_timeout(8000)
        check("H3 final reveal text", await pg.is_visible("text=Our story is still being written."))
        await js_click(pg, "button:has-text('Replay the ending')"); await pg.wait_for_timeout(1500)
        check("H4 replay restarts the ending", await pg.is_visible("text=Looking back"))
        await pg.evaluate("document.getElementById('note').scrollIntoView()"); await pg.wait_for_timeout(400)
        await pg.fill("#fb-message", "E2E note"); await js_click(pg, "button:has-text('Send My Little Note to Arjun')"); await pg.wait_for_timeout(1200)
        check("H5 note: honest error, no false success, copy offered (Supabase not configured)", await pg.is_visible("text=isn't connected yet") and not await pg.is_visible("text=safely delivered") and await pg.is_visible("text=Copy my note"))

        await pg.goto(f"{BASE}/?simulate=after&preview=test", wait_until="networkidle"); await pg.wait_for_timeout(1000)
        await pg.click("text=Open Your Birthday Gift"); await pg.wait_for_timeout(5500)
        await pg.evaluate("document.getElementById('dreams').scrollIntoView()"); await pg.wait_for_timeout(500)
        check("F3 bucket edit persists after refresh (this device)", await pg.locator("text=E2E dream (edited)").count() == 1)
        lit2 = await pg.evaluate("JSON.parse(localStorage.getItem('bhavishya-lanterns')||'{}')")
        check("E4 reasons persist after refresh", "way-you-are:1" in lit2.get("favs", []))
        await ctx.close()

        # I — mobile
        ctx = await b.new_context(viewport={"width": 360, "height": 740}, is_mobile=True, has_touch=True); pg = await ctx.new_page(); watch(pg)
        await open_site(pg)
        await pg.tap("[aria-label='Open menu']"); await pg.wait_for_timeout(500)
        check("I1 mobile menu opens", await pg.is_visible("#mobile-menu"))
        await pg.tap("#mobile-menu >> text=100 Reasons"); await pg.wait_for_timeout(1200)
        check("I2 mobile menu link navigates + closes", not await pg.is_visible("#mobile-menu"))
        await pg.evaluate("document.getElementById('lantern-lake').scrollIntoView()"); await pg.wait_for_timeout(600)
        await pg.locator("[aria-label='Light lantern 4']").tap(); await pg.wait_for_timeout(1500)
        box = await pg.locator("[role=dialog]").bounding_box()
        check("I3 reason modal fits the phone", box and box["width"] <= 360 and box["y"] >= 0, str(box))
        await pg.tap("[aria-label=Close]"); await pg.wait_for_timeout(400)
        sw = await pg.evaluate("document.documentElement.scrollWidth")
        check("I4 no horizontal scroll at 360px", sw <= 360, f"{sw}")
        await ctx.close()

        check("Z no console/page errors across journeys", not errors, "; ".join(errors[:3]))
        await b.close()
    failed = [r for r in results if not r[1]]
    print(f"\n{len(results) - len(failed)}/{len(results)} checks passed")
    sys.exit(1 if failed else 0)

asyncio.run(main())
