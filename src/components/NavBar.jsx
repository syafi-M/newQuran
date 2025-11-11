import { useLocation, A } from "@solidjs/router";
import ThemeToggle from "./ThemeToggle";
import { useSurah } from "../contexts/SurahContext";

export default function Navbar() {
  const { surah } = useSurah();
  const location = useLocation();

  return (
    <nav class="bg-teal-600 dark:bg-[#25221f] shadow-md h-[95px] fixed w-full rounded-b-2xl pt-4 pb-2 px-4 z-50 top-0 flex flex-col justify-between items-stretch transition-all duration-300 ease-in-out">
      <div class="flex justify-between items-center">
        <A
          href={location.pathname == "/surah" ? "/" : "/surah"}
          class="font-semibold text-base text-neutral-100"
        >
          <i class="ri-arrow-left-double-line text-lg"></i> Al Qur'an Indonesia
        </A>
        <ThemeToggle />
      </div>
      <div class="flex justify-between items-center text-sm">
        {location.pathname != "/surah" ? (
          <>
            <A
              href={`/surah/${surah()?.data.suratSelanjutnya.nomor}`}
              class="text-center font-semibold text-neutral-100 w-1/3"
            >
              {surah()?.data.suratSelanjutnya &&
                surah()?.data.suratSelanjutnya.namaLatin}
            </A>
            <A
              href={`/surah/${surah()?.data.nomor}`}
              class="text-center font-semibold underline underline-offset-2 text-neutral-100 w-1/3"
            >
              {surah()?.data.namaLatin || "Surah"}
            </A>
            <A
              href={`/surah/${surah()?.data.suratSebelumnya.nomor}`}
              class="text-center font-semibold text-neutral-100 w-1/3"
            >
              {surah()?.data.suratSebelumnya &&
                surah()?.data.suratSebelumnya.namaLatin}
            </A>
          </>
        ) : (
          <p class="text-center font-semibold underline underline-offset-2 text-neutral-100 w-full">
            Surah
          </p>
        )}
      </div>
    </nav>
  );
}
