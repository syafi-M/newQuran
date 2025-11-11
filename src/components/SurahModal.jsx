import {
  createEffect,
  createResource,
  createSignal,
  onCleanup,
} from "solid-js";
import { useSurah } from "../contexts/SurahContext";

export default function SurahModal({
  dataAyat,
  dataSurat,
  isOpen,
  setIsOpen,
  setSelectedAyat,
  sendToast,
}) {
  const [doTransition, setDoTransition] = createSignal(false);

  const [subModal, setSubModal] = createSignal(false);
  const { setSurah } = useSurah();

  function parseSingleValue(value, defaultValue) {
    try {
      const parsed = JSON.parse(value || defaultValue);
      return Array.isArray(parsed) ? String(parsed[0]) : String(parsed);
    } catch {
      return value || defaultValue;
    }
  }

  const savedSurah = parseSingleValue(localStorage.getItem("noSurah"), "");
  const savedAyat = parseSingleValue(localStorage.getItem("noAyah"), "");
  const [noSurah, setNoSurah] = createSignal(savedSurah); // Default value
  const [noAyat, setAyat] = createSignal(savedAyat); // Default value

  setNoSurah(savedSurah);
  setAyat(savedAyat);

  createEffect(() => {
    if (isOpen && typeof window !== "undefined") {
      document.body.style.overflow = "hidden";
      setDoTransition(true);
    }
  });

  onCleanup(() => {
    document.body.style.overflow = "auto";
    setDoTransition(false);
  });

  function setData() {
    localStorage.setItem("noAyah", dataAyat.nomorAyat);
    localStorage.setItem("noSurah", dataSurat.data.nomor);
    closeModal();
    sendToast(true);
  }

  const closeModal = () => {
    setDoTransition(false);
    setTimeout(() => {
      setSelectedAyat(null);
      setIsOpen(false);
      setSubModal(false);
    }, 199);
  };

  // Function to fetch the correct JSON file
  const allSurah = import.meta.glob("../assets/data/surahs/*.json");
  const fetchSurah = async () => {
    const surah = allSurah[`../assets/data/surahs/${noSurah()}.json`];
    // console.log(allSurah, surah, noSurah());

    return surah ? (await surah()).default : null;
  };

  // Create a reactive resource that fetches Surah data
  const [surah] = createResource(() => noSurah, fetchSurah);

  createEffect(() => {
    if (surah()) setSurah(surah());
  });
  // console.log("Surah data:", surah(), "fetched data:", fetchSurah());

  return (
    <div
      onClick={closeModal}
      class="fixed z-50 min-h-screen w-full inset-0 backdrop-blur-[2px] bg-black/30 transition-all duration-300 ease-in-out"
      style={{
        animation: doTransition()
          ? "fadeIn 0.2s ease-in forwards"
          : "fadeOut 0.2s ease-out forwards",
      }}
    >
      {!subModal() && (
        <div
          onClick={(e) => e.stopPropagation()}
          class="fixed bottom-0 z-[51] inset-x-0 h-auto w-full bg-white dark:bg-[#1E1E1E] text-stone-800/90 dark:text-white rounded-t-2xl drop-shadow-md flex flex-col items-center justify-start"
          style={{
            animation: doTransition()
              ? "fadeIn 0.2s ease-in forwards"
              : "fadeOut 0.2s ease-out forwards",
          }}
        >
          <div className="pb-22">
            <p class="text-center text-sm font-semibold text-stone-800 dark:text-white mt-2">
              {dataSurat?.data.namaLatin} <br /> Ayat {dataAyat?.nomorAyat}
            </p>
            <button
              onClick={() => {
                setTimeout(() => setSubModal(true), 299);
                setDoTransition(true);
              }}
              class="bg-teal-600 text-neutral-100 py-3 px-5 rounded-md text-base font-medium mt-5 shadow-md hover:bg-teal-700 transition"
            >
              Tandai Sebagai Terakhir Dibaca
            </button>
          </div>
        </div>
      )}
      {/* submodal */}
      {subModal() && (
        <div
          onClick={(e) => e.stopPropagation()}
          class="fixed z-50 inset-0 top-[30%] h-fit bg-white dark:bg-[#1E1E1E] text-stone-800/90 dark:text-white rounded-2xl drop-shadow-md flex flex-col items-center justify-between pb-5 mx-5"
          style={{
            animation: doTransition()
              ? "fadeIn 0.2s ease-in forwards"
              : "fadeOut 0.2s ease-out forwards",
          }}
        >
          <span class="bg-teal-600 text-neutral-100 py-2 px-5 rounded-md text-md font-medium mt-4 shadow-md hover:bg-teal-700 transition">
            Tandai Sebagai Terakhir Dibaca
          </span>
          <p class="text-center text-sm font-semibold text-stone-800 dark:text-stone-50 mt-2">
            {noAyat() && noSurah() ? (
              <>
                Ingin Mengganti Dari Surat <br /> {surah()?.data?.namaLatin}{" "}
                Ayat {surah()?.data?.ayat[parseInt(noAyat()) - 1].nomorAyat} ke{" "}
                {dataSurat?.data?.namaLatin} Ayat {dataAyat?.nomorAyat} <br />{" "}
                di dalam daftar terakhir dibaca?
              </>
            ) : (
              <>
                Tambahkan Surat {dataSurat?.data?.namaLatin} Ayat{" "}
                {dataAyat?.nomorAyat} <br /> ke dalam daftar terakhir dibaca?
              </>
            )}
          </p>
          <div class="flex justify-between items-center w-full px-10 pt-5">
            <button
              onClick={() => {
                setTimeout(() => setSubModal(!subModal), 199);
                setDoTransition(true);
              }}
              class="bg-amber-500 text-neutral-100 py-2 px-5 w-[40%] rounded-md text-md font-medium mt-4 shadow-md hover:bg-amber-600 transition"
            >
              Batal
            </button>
            <button
              onClick={() => setData()}
              class="bg-teal-600 text-neutral-100 py-2 px-3 w-[40%] rounded-md text-md font-medium mt-4 shadow-md hover:bg-teal-700 transition"
            >
              Tambah
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
