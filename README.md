# Pomochi

A cozy Pomodoro timer with pixel art aesthetics, customizable themes, and adorable pet companions.

Stay focused, stay cozy.

---

## What is Pomochi?

Pomochi is a browser-based Pomodoro timer that makes productivity feel warm and inviting. It follows the classic Pomodoro Technique cycle — work sessions, short breaks, and long breaks — wrapped in a pixel-art aesthetic inspired by cozy games like Stardew Valley.

The name is a blend of *Pomodoro* and *mochi* — because getting things done should feel as soft and satisfying as biting into a fresh piece of mochi.

---

## Features

**Timer**
- Pomodoro, Short Break, and Long Break sessions with customizable durations
- Auto-start option to flow seamlessly between sessions
- Background timer that keeps running even when you switch tabs
- Browser tab title updates with the remaining time
- Browser notifications when a session completes
- Skip forward to the next session at any time
- Editable pomodoro goal counter with celebration when you complete a cycle

**Pixel Art Pet Companions**
- Choose from 7 adorable pixel art pets: Cat, Dog, Bird, Bunny, Hamster, Fox, and Black Cat
- Your pet reacts to your progress — happy when you complete a session

**Themes**
- 10 handcrafted color themes: Cozy, Sunset, Forest, Ocean, Night, Sakura, Lavender, Mint, Peach, and Gothic
- Full theme system powered by CSS custom properties

**Wallpapers**
- 7 pixel art background wallpapers: Forest, Mountains, Beach, Space, Cozy Room, Garden, and Rainy
- Optional transparency mode to let wallpapers show through the UI

**Task Management**
- Simple task list to track what you're working on
- Add, complete, and clear tasks without leaving the timer

**Customization**
- Toggle sound effects with click feedback
- Toggle animations on or off
- Adjustable transparency mode
- All settings are persisted to localStorage

---

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# Clone the repository
git clone https://github.com/ebrartaspinar/Pomochi.git
cd Pomochi

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run test` | Run tests in watch mode |
| `npm run test:run` | Run all tests once |
| `npm run lint` | Lint the codebase with ESLint |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **UI** | React 18 |
| **State** | Zustand |
| **Styling** | CSS Modules + CSS Custom Properties |
| **Build** | Vite |
| **Language** | TypeScript (strict mode) |
| **Testing** | Vitest + React Testing Library |

Only 3 runtime dependencies: `react`, `react-dom`, and `zustand`.

---

## Project Structure

```
src/
├── domain/              # Business logic (types, constants, utils, entities)
│   ├── types/           # TypeScript type definitions
│   ├── constants/       # Themes, pets, wallpapers, session config
│   ├── entities/        # Domain entities (Pet happiness logic)
│   └── utils/           # Pure utility functions (time, validation, tasks)
├── application/         # Application services (Timer, Audio, Theme, Notification)
│   └── services/
├── store/               # Zustand stores (timer, settings, tasks)
├── hooks/               # Custom React hooks (useTimer, useAudio, usePet, useDocumentTitle)
├── components/          # React components
│   ├── common/          # Reusable: Modal, SelectionGrid, ToggleSetting, ErrorBoundary
│   ├── Timer/           # Timer display and controls
│   ├── SessionTabs/     # Pomodoro / Short Break / Long Break tabs
│   ├── ProgressIndicator/ # Pomodoro counter with editable goal
│   ├── Pet/             # Pixel art pet companion
│   ├── Tasks/           # Task list management
│   ├── Settings/        # Settings modal with all configuration sections
│   ├── GoalCelebration/ # Celebration overlay on cycle completion
│   └── Wallpaper/       # Background wallpaper component
├── __tests__/           # Unit and integration tests
└── test/                # Test setup
```

The architecture follows Clean Architecture principles — domain logic is framework-agnostic, services handle side effects, and components focus purely on rendering.

---

## License

MIT
