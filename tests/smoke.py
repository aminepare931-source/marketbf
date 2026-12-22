"""Test de fumée : ouvre les pages principales (mobile et ordinateur) et vérifie qu'aucune erreur JavaScript ne survient."""
import os
from playwright.sync_api import sync_playwright

BASE = os.environ.get("BASE_URL", "http://localhost:3000") + "/"
SELLER = "MBF.D.user={nom:'Vendeur Test',email:'v@test.bf',role:'Vendeur',ville:'Ouagadougou',id:1,boutique:'Faso Tech'};MBF.sv()"

def go(page, view):
    page.evaluate("v=>{const b=document.createElement('button');b.dataset.go=v;document.body.append(b);b.click();b.remove()}", view)
    page.wait_for_timeout(500)

with sync_playwright() as p:
    browser = p.chromium.launch()
    errors = []
    for name, size in (("mobile", (390, 844)), ("ordinateur", (1440, 900))):
        page = browser.new_page(viewport={"width": size[0], "height": size[1]})
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" and "sw.js" not in m.text and "404" not in m.text else None)
        page.goto(BASE)
        page.wait_for_timeout(1000)
        if page.locator(".bv").count():
            page.locator(".bv [data-v2=s]").first.click()
        page.evaluate(SELLER)
        for view in ("home", "rayons", "filtres", "boutiques", "lives", "compte", "reglages", "tableau", "annonces", "panier"):
            go(page, view)
        page.locator("#app").wait_for()
        print(f"{name} : {len(page.locator('img').all())} images, pages parcourues")
    print("Erreurs JavaScript :", errors or "aucune")
    browser.close()
    raise SystemExit(1 if errors else 0)
