# FitZone Gym Management System

A beginner-friendly React + Vite project covering JSX, fragments, props, state, conditional rendering, CRUD, controlled forms, useEffect, React Router, Context API, Error Boundary and Redux Toolkit.

## Requirements
- Node.js (LTS version)
- VS Code (recommended)

## Run the project
1. Extract the ZIP file.
2. Open the extracted `fitness-gym-management` folder in VS Code.
3. Open Terminal in VS Code.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Main folders
- `src/components`: reusable components and Error Boundary
- `src/pages`: Home, Workouts, Registration and About pages
- `src/context`: theme Context API
- `src/redux`: Redux Toolkit slice and store
- `src/data`: local JSON member details

## Notes for demonstration
- Workout add/search/update/delete is available on the Workouts page.
- The repetition counter on Home uses Redux Toolkit.
- Registration stores new members in React state for the current browser session.
- Member details are loaded from a local JSON file using `useEffect`.
- The live clock uses `setInterval`; cleanup is done with `clearInterval`.
- Theme button switches between light and dark themes.
- The Error Boundary catches rendering errors in its child component tree.
