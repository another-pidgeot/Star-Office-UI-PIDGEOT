from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(
        headless=True,
        executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe"
    )
    page = browser.new_page()
    
    page.evaluate("""
        window.__errors = [];
        window.addEventListener('error', (e) => window.__errors.push('[window] ' + e.message + ' @ ' + e.filename + ':' + e.lineno));
        window.addEventListener('unhandledrejection', (e) => window.__errors.push('[rejection] ' + (e.reason?.message || String(e.reason))));
    """)
    
    page.goto('http://localhost:19002', wait_until='networkidle', timeout=15000)
    page.wait_for_timeout(5000)
    
    errors = page.evaluate("() => window.__errors || []")
    
    print(f"=== Errors: {len(errors)} ===")
    for e in errors:
        print(e)
    
    if not errors:
        print("No errors. All clear!")
    
    # Also verify canvas is visible
    if page.locator('canvas').count() > 0:
        print("Canvas: PRESENT")
    else:
        print("Canvas: NOT FOUND")
    
    browser.close()