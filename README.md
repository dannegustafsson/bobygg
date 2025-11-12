# Piteå Bygg & Entreprenad – Next.js på Vercel

Ett snabbt start-projekt för ett byggföretag i Piteå. Klart att deploya på Vercel.

## Kom igång

```bash
pnpm i   # eller npm i / yarn
pnpm dev # http://localhost:3000
```

## Deploy till Vercel

1. Push till ett Git-repo (GitHub/GitLab/Bitbucket).
2. Importera repot på https://vercel.com/import
3. Byggkommandon: `next build` • Output: `.next`
4. Miljövariabler behövs ej för grundsidan. (Byt gärna ut Formspree i `components/Contact.tsx` när ni vill.)

## Filer

- `app/` – App Router (Next 14), startsidan ligger i `app/page.tsx`
- `components/` – Återanvändbara komponenter (Navbar, Hero, Services, Projects, About, Contact, Footer)
- `public/` – Bilder/ikoner

## Anpassa

- Ändra text, adress och telefon i `Footer.tsx` och `Contact.tsx`.
- Lägg in riktiga projektbilder i `public/` och uppdatera listan i `Projects.tsx`.
- Uppdatera OG/Twitter-meta i `app/layout.tsx`.

Lycka till! ✨
