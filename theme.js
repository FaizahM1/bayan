let bayanTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

try {
  const saved = localStorage.getItem("bayan-theme");
  if (saved === "dark" || saved === "light") bayanTheme = saved;
} catch {}

document.documentElement.dataset.theme = bayanTheme;
document.getElementById("themeColor").setAttribute("content", bayanTheme === "dark" ? "#111712" : "#f6f1e6");
