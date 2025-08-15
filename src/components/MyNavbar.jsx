// MyNavbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import {
  FaHandsPraying, // الأذكار
  FaBookQuran,    // القرآن
  FaMosque,       // مواقيت الصلاة
  FaSun,          // النهار
  FaMoon,         // الليل
  FaRadio         // إذاعة القرآن
} from "react-icons/fa6";
import "./MyNavbar.css";

const MyNavbar = ({ theme, setTheme }) => {
  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <nav className="navbar">
<Link className="logo" to="/">
  <h3>
    <FaMosque className="me-2" />  مسلم
  </h3>
</Link>
      <ul className="nav-links">
        <li>
          <Link to="/prayer-times">
            <FaMosque className="me-2" /> مواقيت الصلاة
          </Link>
        </li>
        <li>
          <Link to="/azkar">
            <FaHandsPraying className="me-2" /> الأذكار
          </Link>
        </li>
        <li>
          <Link to="/quran-audio">
            <FaBookQuran className="me-2" /> مشغل القرآن
          </Link>
        </li>
        <li>
          <Link to="/radio">
            <FaRadio className="me-2" /> إذاعة القرآن
          </Link>
        </li>
        <li>
          <button
            onClick={toggleTheme}
            className="btn btn-outline-warning btn-sm"
          >
            {theme === "dark" ? (
              <>
                <FaMoon className="me-1" /> الوضع الداكن
              </>
            ) : (
              <>
                <FaSun className="me-1" /> وضع النهار
              </>
            )}
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default MyNavbar;
