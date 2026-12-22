import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/**
 * Both icons are always in the markup and CSS picks one, so prerendered pages
 * never show the wrong state before the theme is known. `label` spells it out
 * in the mobile menu.
 */
const ThemeToggle = ({ label = false }: { label?: boolean }) => {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label={label ? undefined : "Switch between light and dark"}
      className="flex h-11 min-w-[2.75rem] items-center justify-center gap-2.5 rounded-full px-3 font-medium transition-colors hover:bg-ink/10"
    >
      <Moon size={19} aria-hidden="true" className="theme-light" />
      <Sun size={19} aria-hidden="true" className="theme-dark" />
      {label && (
        <>
          <span className="theme-light">Dark mode</span>
          <span className="theme-dark">Light mode</span>
        </>
      )}
    </button>
  );
};

export default ThemeToggle;
