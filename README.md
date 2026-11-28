# awaken.

Become who you're capable of becoming.

Front-end-only MVP of AWAKEN, a personal growth app. All data is sample data: no backend, no AI, no login.

## Run

```bash
npm install
npm run dev
```

Stack: React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide icons, Vite.

## Structure

- `src/index.css`: design tokens (colors, fonts, radius) for light and dark mode
- `src/data.ts`: all sample data (quests, goals, posts, mentor replies)
- `src/screens/`: Onboarding, Profile, Community, Mentor
- `src/components/`: Logo, Ring, ProgressBar, Avatar, Modal

Fonts (Instrument Serif and Inter) load from Google Fonts in `index.html`.
