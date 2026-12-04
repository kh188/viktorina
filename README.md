# Viktorina — React o'yini

React + Vite bilan yaratilgan viktorina (test) o'yini. Foydalanuvchi kategoriya tanlaydi, 6 ta savolga 15 soniyadan javob beradi va natijasini ko'radi. Eng yaxshi natija hamda so'nggi o'yinlar tarixi brauzerda saqlanadi.

## Funksiyalar

- 3 ta kategoriya + aralash rejim: IT, Fan, Umumiy, Barchasi
- Har bir savol uchun 4 ta variant
- Har bir savolga 15 soniyalik taymer (vaqt tugasa avtomatik o'tadi)
- To'g'ri/noto'g'ri javobning rang bilan belgilanishi va izohi
- O'yin jarayoni indikatori va ball hisoblagichi
- Natija ekrani: ball, foiz, to'g'ri/noto'g'ri javoblar
- Eng yaxshi natija va so'nggi 10 o'yin tarixi `localStorage`da
- Kategoriyalar bo'yicha statistika (to'g'ri / jami javoblar) va foiz ko'rsatkichi
- Klaviatura bilan boshqarish: `1`–`4` javob tanlash, `Enter` — keyingi savol
- Mobil va desktop uchun moslashuvchan dizayn

## Texnologiyalar

- React 19
- Vite 8
- JavaScript (JSX)
- `useReducer` + `useContext` (state machine)
- `localStorage` (rekord va tarix)
- Oddiy CSS (tashqi UI kutubxonalarsiz)

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda `http://localhost:5173` manzilini oching.

Ishlab chiqarish (production) uchun yig'ish:

```bash
npm run build
npm run preview
```

Kodni tekshirish:

```bash
npm run lint
```

## Loyiha tuzilmasi

```
src/
  App.jsx                     — ekranlar routeri
  data/questions.js           — savollar, kategoriyalar, sozlamalar
  context/
    QuizContext.js            — React Context va useQuiz hook
    QuizProvider.jsx          — useReducer, localStorage, o'yin logikasi
  hooks/useLocalStorage.js    — localStorage bilan ishlash hooki
  components/
    StartScreen.jsx           — boshlash ekrani va kategoriya tanlash
    QuizScreen.jsx            — savol ekrani, taymer va klaviatura
    QuestionCard.jsx          — savol va variantlar
    Timer.jsx                 — taymer ko'rsatkichi
    ProgressBar.jsx           — o'yin jarayoni
    ResultScreen.jsx          — natija va tarix
```

## Saqlanadigan ma'lumotlar

- `viktorina:bestScore` — eng yaxshi natija (ball)
- `viktorina:history` — so'nggi 10 o'yin tarixi
- `viktorina:categoryStats` — kategoriyalar bo'yicha to'g'ri / jami javoblar

Ma'lumotlar faqat brauzerda saqlanadi; server yoki backend ishlatilmaydi.

## Eslatma

Loyiha bo'yicha to'liq reja, holat va komponent tavsiflari Obsidian vault'idagi `04-projects/Viktorina/` papkasida yuritiladi.
