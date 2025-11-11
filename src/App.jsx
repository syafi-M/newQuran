// src/App.tsx
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Index";
import Surah from "./pages/surah/Index";
import HalamanSurah from "./pages/surah/HalamanSurah";
import NotFound from "./pages/NotFound";
import { Route, Router } from "@solidjs/router";
import { SurahProvider } from "./contexts/SurahContext";
import { MetaProvider } from "@solidjs/meta";

export default function App() {
  return (
    <MetaProvider>
      <SurahProvider>
        <Router>
          <Route path="/" component={Home} />
          <Route path="/surah">
            <Route path="/" component={Surah} />
            <Route path="/:id" component={HalamanSurah} />
          </Route>
          <Route path="*" component={NotFound} />
        </Router>
      </SurahProvider>
    </MetaProvider>
  );
}
