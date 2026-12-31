# reel-du-tricot-sur-facebook

Visuels et textes de Maison Zniti pour Facebook, Instagram et WhatsApp.

- `visuels/couverture-facebook.png` : photo de couverture de la page (1640 × 720)
- `visuels/post-comment-commander.png` : publication « Comment commander » (1080 × 1350)
- `visuels/generer.js` : script qui crée ces deux images
- `visuels/nouvel-an-2027.png` : vœux du Nouvel An pour Facebook et Instagram (1080 × 1350)
- `visuels/nouvel-an-2027-tiktok.png` : la même avec le nom TikTok @maison.zniti ; les deux sont créées par `visuels/nouvel-an.js`
- `textes/` : légendes, bios et messages prêts à coller

## Refaire les images

Il faut Node.js et Playwright avec Chromium (`npm install --no-save playwright && npx playwright install chromium`).

```
cd visuels
npm install
npm run generer
```

Pour changer un texte, un prix ou un numéro, modifiez `visuels/generer.js`, puis relancez la commande.
