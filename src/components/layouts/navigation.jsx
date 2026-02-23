import { useEffect, useState } from "react";
import navigation from "@data/navigation.json";

export default function Navigation({ pageUrl }) {
  const [isSticky, setSticky] = useState(false);
  const [windowWidth, setWindowWidth] = useState(993);
  const [activeTheme, setActiveTheme] = useState("null");
  const [buttonTheme, setButtonTheme] = useState("dark");
  const getStoredTheme = () => localStorage.getItem("theme");
  const setStoredTheme = (theme) => localStorage.setItem("theme", theme);

  const getPreferredTheme = () => {
    const storedTheme = getStoredTheme();
    if (storedTheme === "light" || storedTheme === "dark") {
      return storedTheme;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const setTheme = (theme) => {
    if (
      theme === "auto" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      document.documentElement.setAttribute("data-bs-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-bs-theme", theme);
    }
  };

  useEffect(() => {
    // 監聽深色模式變化

    const darkModeMediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const handleDarkModeChange = () => {
      const storedTheme = getStoredTheme();
      if (storedTheme !== "light" && storedTheme !== "dark") {
        setTheme(getPreferredTheme());
      }
    };
    darkModeMediaQuery.addEventListener("change", handleDarkModeChange);

    // 初始化時設置主題
    setStoredTheme(getPreferredTheme());
    setActiveTheme(getPreferredTheme());
    setButtonTheme(getPreferredTheme() === "dark" ? "light" : "dark");
    setTheme(activeTheme);
    // 卸載時清除事件監聽
    return () => {
      darkModeMediaQuery.removeEventListener("change", handleDarkModeChange);
    };
  }, [activeTheme]);

  const showActiveTheme = (theme, focus = false) => {
    if (document.documentElement.getAttribute("data-bs-theme") == "dark") {
      document.documentElement.setAttribute("data-bs-theme", "light");
    } else {
      document.documentElement.setAttribute("data-bs-theme", "dark");
    }
  };

  const handleThemeClick = () => {
    setStoredTheme(getPreferredTheme() === "dark" ? "light" : "dark");
    setTheme(getPreferredTheme() === "dark" ? "light" : "dark");
    showActiveTheme(getPreferredTheme() === "dark" ? "light" : "dark", true);
    setButtonTheme(getPreferredTheme() === "dark" ? "light" : "dark");
  };

  const handleScroll = () => {
    setSticky(window.scrollY >= 70);
  };
  const handleResize = () => {
    setWindowWidth(window.innerWidth);
  };
  useEffect(() => {
    setWindowWidth(window.innerWidth);
    setSticky(window.scrollY >= 70);
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleClick = (event) => {
    document.getElementById("mainnavigationBar").classList.toggle("bg-nav");
  };
  const lm = windowWidth >= 577 ? navigation.logo0 : navigation.logoM;

  const logoSrc =
    windowWidth >= 992 ? (isSticky ? navigation.logo0 : navigation.logo) : lm;

  const c =
    windowWidth >= 992
      ? isSticky
        ? "text-black"
        : "text-white"
      : "text-black";

  return (
    <>
      <header>
        <nav
          className={`navbar navbar-expand-lg position-fixed vw-100 zindex-dropdown${
            isSticky ? " sticky-nav" : ""
          }`}
          id="mainnavigationBar"
        >
          <div className="container-fluid">
            <a className="navbar-brand" href="/">
              <img src={logoSrc} alt="Nav-Logo" />
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
              onClick={handleClick}
            >
              <span className="navbar-toggler-default">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="https://www.w3.org/2000/svg"
                >
                  <line
                    x1="3.5"
                    y1="5.5"
                    x2="21.5"
                    y2="5.5"
                    stroke="#292D32"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="4.5"
                    y1="12.5"
                    x2="21.5"
                    y2="12.5"
                    stroke="#292D32"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="11.5"
                    y1="19.5"
                    x2="21.5"
                    y2="19.5"
                    stroke="#292D32"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="navbar-toggler-toggled">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M21.5 6.5L6.5 21.5"
                    stroke="#404152"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M21.5 21.5L6.5 6.5"
                    stroke="#404152"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>

            <div
              className="collapse navbar-collapse nav-block"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav ms-auto mt-5 mt-lg-0">
                {navigation.objects.map((link, i) => (
                  <li key={i} className="nav-item">
                    <a
                      href={`${link.link}`}
                      className={`nav-site ${c} ${
                        pageUrl?.pathname === link.link ? "active" : ""
                      } `}
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="navbar-nav ms-auto mb-20 mb-lg-0">
                {navigation.items.map((link, i) => (
                  <li key={i} className="nav-item">
                    <a
                      href={`${link.link}`}
                      className={`nav-link ${c} ${
                        pageUrl?.pathname.split("/")[1] ===
                        link.link.split("/")[1]
                          ? "active"
                          : ""
                      }`}
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
                <button
                  type="button"
                  className={`btn btn-${buttonTheme}`}
                  data-bs-theme-value={buttonTheme}
                  onClick={() => handleThemeClick()}
                  id="mode"
                >
                  <span className="color-mode">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-brightness-high"
                      viewBox="0 0 16 16"
                    >
                      <path d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z" />
                    </svg>
                  </span>
                </button>
              </ul>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
