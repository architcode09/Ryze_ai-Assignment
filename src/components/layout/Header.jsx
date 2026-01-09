import { Link } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="w-full border-b border-black/10 dark:border-white/10 py-4 px-8 flex justify-between items-center bg-white dark:bg-black transition-colors">

      {/* Logo */}
      <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
        Ryze AI
      </h1>

      {/* Navigation */}
      <nav className="space-x-6 text-lg hidden md:block">
        <Link to="/" className="hover:text-blue-500 transition">
          Home
        </Link>
        <Link to="/case-studies" className="hover:text-blue-500 transition">
          Case Studies
        </Link>
        <Link to="/about" className="hover:text-blue-500 transition">
          About Us
        </Link>
      </nav>

      {/* Right actions */}
      <div className="flex items-center gap-4">

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10 transition"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* CTA */}
        <button className="cta-btn bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>

      </div>

    </header>
  );
}
