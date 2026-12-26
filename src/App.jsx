import { Routes, Route, NavLink } from "react-router-dom";
import { useTheme } from "./context/ThemeContext";
import Home from "./pages/Home";
import Workouts from "./pages/Workouts";
import Registration from "./pages/Registration";
import About from "./pages/About";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={theme}>
      <header className="topbar">
        <h2>FitZone</h2>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/workouts">Workouts</NavLink>
          <NavLink to="/registration">Registration</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
        <button onClick={toggleTheme}>Switch theme</button>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<h2>404 - Page not found</h2>} />
        </Routes>
      </main>
    </div>
  );
}
