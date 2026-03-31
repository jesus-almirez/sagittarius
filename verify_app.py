from playwright.sync_api import sync_playwright
import time

def run_verification(page):
    url = "http://localhost:5173"

    # 1. Home Page
    page.goto(url)
    page.wait_for_timeout(2000)
    page.screenshot(path="screenshots/1_home.png")

    # 2. Navigate to Star Chart (using Top Bar)
    page.locator('nav').get_by_role("link", name="Star Chart").click()
    page.wait_for_timeout(2000)
    page.get_by_text("Infrared View").click()
    page.wait_for_timeout(1000)
    page.screenshot(path="screenshots/2_starchart.png")

    # 3. Navigate to Nebulae (using Sidebar Gallery link)
    page.locator('aside').get_by_role("link", name="Gallery").click()
    page.wait_for_timeout(2000)
    page.evaluate("window.scrollTo(0, 500)")
    page.wait_for_timeout(1000)
    page.screenshot(path="screenshots/3_nebulae_observation.png")

    # 4. Navigate to Coordinates (using Top Bar)
    page.locator('nav').get_by_role("link", name="Coordinates").click()
    page.wait_for_timeout(2000)
    page.get_by_placeholder("2024-05-12T22:30Z").fill("2025-01-01T00:00Z")
    page.get_by_role("button", name="Transmit Entry").click()
    page.wait_for_timeout(1500)
    page.screenshot(path="screenshots/4_coordinates.png")

    # 5. Navigate to Nebulae (using Top Bar)
    page.locator('nav').get_by_role("link", name="Nebulae").click()
    page.wait_for_timeout(2000)
    page.screenshot(path="screenshots/5_nebulae.png")

if __name__ == "__main__":
    import os
    os.makedirs("screenshots", exist_ok=True)
    os.makedirs("videos", exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            record_video_dir="videos",
            viewport={'width': 1280, 'height': 720}
        )
        page = context.new_page()
        try:
            page.goto("http://localhost:5173")
            run_verification(page)
        finally:
            context.close()
            browser.close()
