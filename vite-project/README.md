# 🚀 React Job Board UI

A modern, responsive Job Board / Job Finder User Interface built with React and Vite.

## 🌟 Features

- **Job Listings Grid:** Beautifully designed job cards displaying company details, salaries, and tags.
- **Dynamic Icons:** Integration with `react-icons` for company logos and UI elements.
- **Search, filter & sort:** Live search across title, company, location and tags (press `/` to focus, `Esc` to clear), job-type chips, a "Saved only" view and sorting by newest, pay or company.
- **Save Jobs:** Toggle saved jobs; your list is remembered across visits (localStorage) and counted in the header.
- **Apply:** One-click apply with confirmation toast.
- **Loading / empty / error states:** Skeleton cards while loading, helpful empty states and a retry on error.
- **Dark mode:** Follows your system setting with a manual toggle that is remembered.
- **Accessible & responsive:** Keyboard-friendly with visible focus rings, ARIA labels, skip link, reduced-motion support; works from phones to desktops.

## 🛠️ Tech Stack

- **Framework:** [React](https://reactjs.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** Vanilla CSS
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/)
- **Testing:** [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/)

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/omm-prakash18/job-finder-ui.git
   ```

2. Navigate to the project directory:
   ```bash
   cd job-finder-ui/vite-project
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173` to view the app!

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm test` | Run the test suite once (`npm run test:watch` for watch mode) |
| `npm run lint` | Lint with ESLint |
| `npm run build` | Production build into `dist/` |
