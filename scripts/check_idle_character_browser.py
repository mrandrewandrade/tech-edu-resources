#!/usr/bin/env python3
"""Exercise and capture the global idle-character interaction in a rendered site."""

from __future__ import annotations

import argparse
import contextlib
import functools
import http.server
import os
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, _format: str, *_args: object) -> None:
        pass


@contextlib.contextmanager
def serve(directory: Path):
    handler = functools.partial(QuietHandler, directory=str(directory))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield f"http://127.0.0.1:{server.server_port}"
    finally:
        server.shutdown()
        thread.join(timeout=5)


def check_page(
    page, url: str, screenshot_dir: Path, prefix: str, character_index: int = 0
) -> None:
    page.goto(url, wait_until="networkidle")
    available = page.evaluate("window.__terIdleCharacter.ready")
    assert available is True
    assert page.evaluate(f"window.__terIdleCharacter.show({character_index})") is True
    popup = page.locator(".ter-idle-character")
    popup.wait_for(state="visible")
    assert popup.get_attribute("data-state") == "entering"
    assert (
        popup.locator(".ter-idle-character__bubble").evaluate(
            "element => getComputedStyle(element).visibility"
        )
        == "hidden"
    )
    page.screenshot(path=screenshot_dir / f"{prefix}-face-first.png", full_page=True)
    page.wait_for_timeout(1000)
    assert popup.get_attribute("data-state") == "visible"
    expected_face = (
        "dr-andraoid-face-128x128.png"
        if character_index == 0
        else "community-atlas-face-256x256.png"
    )
    assert popup.locator(".ter-idle-character__portrait").get_attribute("src").endswith(expected_face)
    assert popup.get_by_role("button", name="Dismiss character thought").is_visible()
    if character_index == 1:
        assert popup.locator(".ter-idle-character__quote").inner_text() == (
            "“Little by little fills the measure.”"
        )
        assert popup.locator(".ter-idle-character__translation").is_visible()
        assert popup.locator(".ter-idle-character__translation").inner_text() == (
            "Kiswahili · “Haba na haba hujaza kibaba.”"
        )
        assert popup.locator(".ter-idle-character__attribution").count() == 0
        assert popup.locator(".ter-idle-character__independence").count() == 0
        source = popup.locator(".ter-idle-character__source")
        assert source.is_visible()
        assert source.inner_text() == "Source"
        assert source.get_attribute("href").startswith("https://")
    page.screenshot(path=screenshot_dir / f"{prefix}-appearance.png", full_page=True)

    popup.locator(".ter-idle-character__portrait").click()
    assert popup.get_attribute("data-state") == "poof"
    page.wait_for_timeout(220)
    page.screenshot(path=screenshot_dir / f"{prefix}-poof.png", full_page=True)
    popup.wait_for(state="hidden")

    assert page.evaluate("window.__terIdleCharacter.show(1)") is True
    page.keyboard.press("Escape")
    page.wait_for_function(
        "document.querySelector('.ter-idle-character').dataset.dismissedBy === 'escape'"
    )
    popup.wait_for(state="hidden")

    page.evaluate(
        """
        () => sessionStorage.setItem('ter-idle-character-active-v1', JSON.stringify({
          character: 'dr-andraoid',
          quote: 'dr-andraoid-farm-to-feed'
        }))
        """
    )
    page.reload(wait_until="networkidle")
    popup = page.locator(".ter-idle-character")
    popup.wait_for(state="visible")
    page.wait_for_timeout(1000)
    assert popup.get_attribute("data-character") == "dr-andraoid"
    assert popup.get_attribute("data-quote") == "dr-andraoid-farm-to-feed"
    popup.get_by_role("button", name="Dismiss character thought").click()
    popup.wait_for(state="hidden")
    page.reload(wait_until="networkidle")
    assert page.evaluate("sessionStorage.getItem('ter-idle-character-active-v1')") is None

    page.evaluate(
        """
        () => {
          const dialog = document.createElement('dialog');
          dialog.open = true;
          document.body.append(dialog);
        }
        """
    )
    assert page.evaluate("window.__terIdleCharacter.show(2)") is False


def launch_browser(playwright):
    candidates = [
        Path(os.environ.get("PROGRAMFILES", "C:/Program Files"))
        / "Google/Chrome/Application/chrome.exe",
        Path(os.environ.get("PROGRAMFILES(X86)", "C:/Program Files (x86)"))
        / "Microsoft/Edge/Application/msedge.exe",
        Path(os.environ.get("PROGRAMFILES", "C:/Program Files"))
        / "Microsoft/Edge/Application/msedge.exe",
    ]
    executable = next((path for path in candidates if path.is_file()), None)
    if executable:
        return playwright.chromium.launch(executable_path=str(executable))
    return playwright.chromium.launch()


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--site", type=Path, default=Path("site/_site"))
    parser.add_argument("--screenshots", type=Path, default=Path("tmp/idle-character-check"))
    args = parser.parse_args()
    site = args.site.resolve()
    screenshots = args.screenshots.resolve()
    screenshots.mkdir(parents=True, exist_ok=True)

    with serve(site) as base_url, sync_playwright() as playwright:
        browser = launch_browser(playwright)
        desktop = browser.new_page(viewport={"width": 1440, "height": 1000})
        check_page(desktop, base_url + "/index.html", screenshots, "desktop")
        desktop.close()

        mobile = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True)
        check_page(mobile, base_url + "/index.html", screenshots, "mobile", character_index=1)
        mobile.close()

        reduced_context = browser.new_context(reduced_motion="reduce")
        reduced = reduced_context.new_page()
        reduced.goto(base_url + "/index.html", wait_until="networkidle")
        state = reduced.evaluate("window.__terIdleCharacter.getState()")
        assert state == {"enabled": False, "reason": "reduced-motion"}
        reduced_context.close()
        browser.close()

    print(f"PASS idle-character browser checks; screenshots: {screenshots}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
