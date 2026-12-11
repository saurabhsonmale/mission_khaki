# मिशन खाकी — Police Bharti Preparation

एक संपूर्ण, मोबाइल-अनुकूल, zero-backend React/Vite ऐप।

## स्थानीय चालू करणे

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Free GitHub Deployment

### 1. GitHub वर repository तयार करा

```bash
cd C:\Users\ADMIN\mission-khaki-police-bharti
git add .
git commit -m "Prepare Mission Khaki for deployment"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
git push -u origin main
```

जर repository आधीच connected असेल, तर खालीलने push करा:

```bash
git push origin main
```

### 2. Vercel (Free Hobby)

1. https://vercel.com वर GitHub accountने sign-in करा.
2. **Add New Project** निवडा आणि GitHub repository import करा.
3. Framework: **Vite**
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. **Deploy** वर click करा.

SPA routing मध्ये `vercel.json` वापरला आहे, त्यामुळे refresh किंवा direct route वर 404 येणार नाही.

### 3. Netlify (Free Starter)

1. https://app.netlify.com वर GitHub accountने sign-in करा.
2. **Add new project → Import from Git** निवडा.
3. Repository निवडा.
4. Build Command: `npm run build`
5. Publish Directory: `dist`
6. **Deploy** करा.

`public/_redirects` मध्ये `/* /index.html 200` rule आहे, त्यामुळे Netlify routing सुरक्षित आहे.

### Live site अपडेट

कोड बदलून खालील commands वापरा:

```bash
git add .
git commit -m "Update Mission Khaki"
git push origin main
```

GitHub वर push होताच Vercel किंवा Netlify आपोआप नवीन build deploy करतो.

## स्थानीय links

WhatsApp/Telegram आणि PDF download links `src/config/siteConfig.ts` मध्ये ठेवा. लिंक उपलब्ध नसल्यास UI safe fallback बटण दाखवते.

## features

- 45+ mock-test MCQs
- Subject-wise CBT practice
- Question bookmarks आणि wrong-answer vault
- PYQ filters आणि solved-paper modal
- Reading list आणि daily current affairs
- Flashcards आणि physical score calculator
- LocalStorage persistence
