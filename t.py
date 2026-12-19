from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':360,'height':800})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    # simulation deep links
    for sec in ['ldr','calvin','glycolysis','link','krebs','oxphos','anaer-animal','anaer-plant']:
        pg.goto(f'http://localhost:8803/teaching/simulations/bioenergetics/#{sec}'); pg.wait_for_timeout(500)
        t=pg.eval_on_selector('.subtab[aria-pressed="true"]','e=>e.dataset.sub'); top=pg.eval_on_selector('.toptab[aria-pressed="true"]','e=>e.dataset.top')
        print(sec,'->',top,t,'OK' if t==sec else 'FAIL')
    pg.goto('http://localhost:8803/teaching/simulations/bioenergetics/'); pg.wait_for_timeout(500)
    print('no hash ->',pg.eval_on_selector('.subtab[aria-pressed="true"]','e=>e.dataset.sub'))
    # lessons
    for c in ['lightdep','chemios','calvin','krebs','glycolysis','anaerobic']:
        pg.goto(f'http://localhost:8803/alevel/#catchup-a5-{c}'); pg.wait_for_timeout(1500)
        print(c,pg.eval_on_selector_all('.sim-link a','a=>a.map(x=>x.getAttribute("href")+" | "+x.textContent)'))
    print('errors',errs)
    b.close()
