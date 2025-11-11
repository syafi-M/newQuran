import { MetaProvider } from "@solidjs/meta";
import { createContext, useContext, createSignal } from "solid-js";

// Define the Surah type based on your JSON structure
// Create a context with default value as undefined
const SurahContext = createContext(undefined);

// Context Provider Component
export function SurahProvider(props) {
  const [surah, setSurah] = createSignal(null);

  return (
    <MetaProvider>
      <SurahContext.Provider value={{ surah, setSurah }}>
        {props.children}
      </SurahContext.Provider>
    </MetaProvider>
  );
}

// Hook to use the Surah context safely
export function useSurah() {
  const context = useContext(SurahContext);

  if (!context) {
    throw new Error("useSurah must be used within a SurahProvider");
  }
  return context;
}
