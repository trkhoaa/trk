import { useEffect } from "react";

export function ThemeProvider({ children }) {
  useEffect(() => {
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      const theme = colorScheme.matches ? "dark" : "light";

      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;

      document.querySelector('meta[name="theme-color"]')?.setAttribute(
        "content",
        theme === "dark" ? "#000000" : "#ffffff"
      );
    };

    applyTheme();
    colorScheme.addEventListener("change", applyTheme);

    return () => colorScheme.removeEventListener("change", applyTheme);
  }, []);

  return children;
}
