from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':360,'height':800},device_scale_factor=2)
    pg.goto('http://localhost:8803/alevel/#catchup-a5-krebs'); pg.wait_for_timeout(1500)
    el=pg.query_selector_all('.sim-link')[1]; el.scroll_into_view_if_needed()
    pg.evaluate("window.scrollBy(0,-420)"); pg.wait_for_timeout(300)
    pg.screenshot(path='/tmp/dl/krebs-link.png')
    pg.click('.sim-link >> nth=1 >> a'); pg.wait_for_timeout(1200)
    print(pg.url, pg.eval_on_selector('.subtab[aria-pressed="true"]','e=>e.textContent'))
    pg.screenshot(path='/tmp/dl/sim-krebs.png')
    b.close()
