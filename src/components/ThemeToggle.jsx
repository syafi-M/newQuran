import { createSignal, onMount } from "solid-js";

const ThemeToggle = () => {
  const getInitialTheme = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "light";
    }
    return "light";
  };

  const [theme, setTheme] = createSignal(getInitialTheme());
  const [isRotating, setIsRotating] = createSignal(false);

  onMount(() => {
    document.documentElement.setAttribute("data-theme", theme());
  });

  const toggleTheme = () => {
    setIsRotating(true);
    setTimeout(() => setIsRotating(false), 300);

    const newTheme = theme() === "light" ? "dark" : "light";
    setTheme(newTheme);

    if (typeof window !== "undefined") {
      localStorage.setItem("theme", newTheme);
    }

    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <button
      class="w-10 h-10 bg-gray-200 dark:bg-[#25221f] rounded-full flex justify-center items-center transition-all duration-300 ease-in-out"
      onClick={toggleTheme}
    >
      <div
        class={`transition-all duration-300 flex justify-center items-center ${
          isRotating() ? "rotate-180" : ""
        }`}
      >
        <i
          class={`${
            theme() === "light"
              ? "ri-moon-line text-teal-800"
              : "ri-sun-line text-yellow-400"
          } text-xl transition-transform duration-300`}
        ></i>
      </div>
    </button>
  );
};

export default ThemeToggle;
