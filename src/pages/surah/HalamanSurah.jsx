import {
  createEffect,
  createResource,
  createSignal,
  onCleanup,
  onMount,
} from "solid-js";
import { useLocation, useParams } from "@solidjs/router";
import MainLayout from "../../layouts/MainLayout";
import { useSurah } from "../../contexts/SurahContext";
import SurahModal from "../../components/SurahModal";
import toast, { Toaster } from "solid-toast";
import { LazyAyat } from "../../components/LazyAyat";

export default function HalamanSurah() {
  const params = useParams(); // Get ID from URL
  const { setSurah } = useSurah();
  const [selectedAyat, setSelectedAyat] = createSignal(null); // Ayat yang dipilih
  const [isOpen, setIsOpen] = createSignal(false); // Status modal
  const location = useLocation();

  // Function to fetch the correct JSON file
  const fetchSurah = async (id) => {
    try {
      const surahData = await import(`../../assets/data/surahs/${id}.json`);
      return surahData.default; // Ensure you return the default export
    } catch (error) {
      console.error("Surah not found:", error);
      return null;
    }
  };

  // Create a reactive resource that fetches Surah data
  const [surah] = createResource(() => params.id, fetchSurah);

  createEffect(() => {
    if (surah()) setSurah(surah());
    // console.log(surah());
  });

  const openModal = (ayat) => {
    setSelectedAyat(ayat);
    setIsOpen(true);
  };

  const handleToast = (status) => {
    // console.log(status);
    if (status) {
      toast.success("Sukses Tersimpan");
    }
  };

  createEffect(() => {
    if (surah()) {
      const scrollId = new URLSearchParams(location.search).get("scrollTo");
      if (scrollId) {
        setTimeout(() => {
          requestAnimationFrame(() => {
            const el = document.getElementById(scrollId);
            el?.scrollIntoView({ behavior: "smooth", block: "center" });
          });
        }, 300);
      }
    }
  });

  return (
    <MainLayout>
      <div class="mt-16 w-full">
        {surah() ? (
          <>
            <div class="bg-[#f1e4cc] dark:bg-[#292723] text-stone-800/90 dark:text-white font-semibold p-2 px-4 my-1 rounded-md flex items-center justify-between transition-all duration-300 ease-in-out">
              <div>
                <p class="text-md">
                  {surah().data.namaLatin} - {surah().data.nama}
                </p>
                <p class="text-xs">
                  {surah().data.arti} -{" "}
                  {surah().data.tempatTurun == "Mekah"
                    ? "Makiyyah"
                    : "Madaniyah"}
                </p>
              </div>
              <p class="text-center text-xs">
                {surah().data.jumlahAyat} <br /> Ayat
              </p>
            </div>
            <div class="text-stone-800/95 dark:text-white transition-all duration-300 ease-in-out">
              {surah().data.nomor != 1 && surah().data.nomor != 9 && (
                <p
                  dir="rtl"
                  style={{ "font-family": "var(--font-indoPack)" }}
                  class="text-center text-4xl py-3 mt-5 mb-4 mx-5 bg-[#f1e4cc] dark:bg-[#25231f] rounded-md transition-all duration-300 ease-in-out"
                >
                  بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
                </p>
              )}
              {surah().data.ayat.map((ayat) => {
                return (
                  <>
                    <LazyAyat
                      ayat={ayat}
                      surah={surah()}
                      onClick={() => openModal(ayat)}
                    />
                  </>
                );
              })}
            </div>
          </>
        ) : (
          <p class="text-center text-red-500 mt-5">Surah not found!</p>
        )}
        {isOpen() && (
          <SurahModal
            dataAyat={selectedAyat()}
            dataSurat={surah()}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            setSelectedAyat={setSelectedAyat}
            sendToast={handleToast}
          />
        )}
        <Toaster position="bottom-center" />
      </div>
    </MainLayout>
  );
}
