import bgWhite from "../assets/bg_white.webp";
import logoQuran from "../assets/logo_quran.webp";
import sac from "../assets/sac.png";
import { createSignal, Show } from "solid-js";
import { A } from "@solidjs/router";
import { Title } from "@solidjs/meta";

export default function Home() {
  const [isOpen, setIsOpen] = createSignal(false);
  const [isClosing, setIsClosing] = createSignal(false);

  function parseSingleValue(value, defaultValue) {
    try {
      const parsed = JSON.parse(value || defaultValue);
      return Array.isArray(parsed) ? String(parsed[0]) : String(parsed);
    } catch {
      return value || defaultValue;
    }
  }

  const savedSurah = parseSingleValue(localStorage.getItem("noSurah"), "1");
  const savedAyat = parseSingleValue(localStorage.getItem("noAyah"), "1");

  const [surah, setSurah] = createSignal(savedSurah); // Default value
  const [ayat, setAyat] = createSignal(savedAyat); // Default value

  setSurah(savedSurah);
  setAyat(savedAyat);

  const closeModal = (e) => {
    setIsClosing(true); // Start closing animation
    setTimeout(() => {
      setIsClosing(false); // Reset closing state
      setIsOpen(false); // Actually hide the modal
    }, 150); // Matches animation duration
    e.stopPropagation();
  };

  return (
    <>
      <Title>Al-Qur'an Indonesia</Title>
      <main
        class="fade-in-page text-center min-h-screen bg-cover bg-center"
        style={{
          "background-image": `url(${bgWhite})`,
          animation: "fadeIn 0.5s ease-out",
        }}
      >
        {/* Header */}
        <div class="relative flex items-center">
          <a
            href="https://www.sac-po.com"
            target="_blank"
            class="flex justify-start items-center bg-white absolute top-5 left-0 rounded-r-full pr-2 shadow-md"
          >
            <img src={sac} alt="sac" width={45} class="p-2" />
            <p class="text-xs font-semibold text-stone-700">
              PT. Surya Amanah Cendikia
            </p>
          </a>
          <div class="flex items-center">
            <i
              onClick={() => setIsOpen(true)}
              class="ri-information-line text-stone-500 text-3xl absolute top-6 right-5 cursor-pointer hover:text-stone-700 transition"
            ></i>
          </div>
        </div>

        {/* Main Content */}
        <div class="pt-[30vh] md:pt-[10%] flex justify-center items-center flex-col mx-10">
          <img src={logoQuran} alt="logo-quran" width={85} />
          <h1 class="font-bold text-lg text-stone-800">Al-Qur'an Indonesia</h1>
          <A
            href="/surah"
            class="bg-teal-600 text-neutral-100 py-3 rounded-md text-base font-medium w-full mt-5 shadow-md hover:bg-teal-700 transition"
          >
            Baca Al-Qur'an
          </A>
          <A
            href={`/surah/${surah()}?scrollTo=ayat${ayat()}`}
            class="bg-teal-600 text-neutral-100 py-3 rounded-md text-base font-medium w-full mt-5 shadow-md hover:bg-teal-700 transition"
          >
            Terakhir Dibaca
          </A>
        </div>

        {/* footer */}
        <footer class="fixed bottom-0 inset-x-0 mb-5 text-xs">
          <p>
            Copyright © 2025 - All Right Reserved By <br /> PT. Surya Amanah
            Cendekia Ponorogo
          </p>
        </footer>

        {/* Modal Info */}
        <Show when={isOpen()}>
          <div
            class={`fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center transition-all ${
              isClosing() ? "animate-fadeOut" : "animate-fadeIn"
            }`}
            style={{
              animation: isClosing()
                ? "fadeOut 0.3s ease-in-out"
                : "fadeIn 0.3s ease-in-out",
            }}
            onClick={(e) => closeModal(e)}
          >
            <div
              class={`bg-white p-6 rounded-lg shadow-lg w-5/6 max-w-md mx-auto transition-all`}
              style={{
                animation: isClosing()
                  ? "scaleOut 0.3s ease-in-out"
                  : "scaleIn 0.3s ease-in-out",
              }}
              onClick={(e) => closeModal(e)}
            >
              <h1 class="font-bold text-lg text-stone-800">Informasi</h1>
              <p class="text-stone-700 mt-2 leading-relaxed text-sm">
                Sumber utama dari data yang terdapat pada API Al Quran ini
                adalah Aplikasi Quran Kementerian Agama Republik Indonesia,{" "}
                <br />
                <a
                  href="https://equran.id/"
                  target="_blank"
                  class="underline text-teal-600"
                >
                  Sumber API.
                </a>
              </p>
            </div>
          </div>
        </Show>
      </main>
    </>
  );
}
