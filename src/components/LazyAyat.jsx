import { createSignal, onCleanup, onMount } from "solid-js";
import { convertToArabicNumber } from "../utils/SomeFunc";
import noSuratBox from "../assets/noSuratBox.svg";

export function LazyAyat(props) {
  const [inView, setInView] = createSignal(false); // State to track if the component is in view
  let ref; // Reference to the div element

  onMount(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect(); // Stop observing once it's in view
          }
        });
      },
      {
        rootMargin: "0px", // Adjust this if you want to pre-load items slightly before they enter the viewport
        threshold: 0.1, // Trigger when 10% of the item is visible
      }
    );

    observer.observe(ref);

    onCleanup(() => {
      observer.disconnect();
    });
  });
  return (
    <div
      ref={ref}
      onClick={props.onClick}
      class="relative p-4 my-2 text-sm rounded-md subpixel-antialiased odd:bg-[#f1e4cc] dark:odd:bg-[#25231f] even:bg-transparent transition-all duration-300 ease-in-out min-h-[10px]"
    >
      <p class="absolute top-1 left-1 text-[10px] font-semibold opacity-80 dark:text-white transition-all duration-300 ease-in-out">
        Ayat {props.ayat.nomorAyat}-{props.surah.data.jumlahAyat}
      </p>
      <div class="mt-2">
        <div
          dir="rtl"
          class="flex flex-wrap items-center gap-2 leading-relaxed"
        >
          <span
            id={`ayat${props.ayat.nomorAyat}`}
            dir="rtl"
            style={{ "font-family": "var(--font-indoPack)" }}
            class="inline-block text-[2rem] leading-[54px]"
          >
            {props.ayat.teksArab}{" "}
            <div class="inline-block relative w-10 h-10 shrink-0 align-middle">
              <img
                src={noSuratBox}
                class="absolute inset-0 w-full h-full object-contain pointer-events-none"
                alt="box"
              />
              <span class="relative z-10 flex items-center justify-center w-full h-full text-lg font-semibold text-black dark:text-white">
                {convertToArabicNumber(props.ayat.nomorAyat)}
              </span>
            </div>
          </span>
        </div>
      </div>

      <p class="mt-4 mb-2 text-teal-800 dark:text-teal-700 font-medium transition-all duration-300 ease-in-out">
        {props.ayat.teksLatin}
      </p>
      <p class="font-medium">{props.ayat.teksIndonesia}</p>
    </div>
  );
}
