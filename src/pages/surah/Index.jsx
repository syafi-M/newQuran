import { createMemo } from "solid-js";
import { useNavigate, useSearchParams, A } from "@solidjs/router";
import MainLayout from "../../layouts/MainLayout";
import surahs from "../../assets/data/surahs.json"; // Assuming you have a JSON file with all surahs

export default function Surah() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  // Compute filtered surahs based on search
  const filteredSurahs = createMemo(() => {
    const query =
      (Array.isArray(searchParams.search)
        ? searchParams.search[0]
        : searchParams.search
      )?.toLowerCase() || "";
    return surahs.data.filter(
      (surah) =>
        surah.namaLatin.toLowerCase().includes(query) ||
        surah.nama.toLowerCase().includes(query) ||
        surah.nomor.toString().includes(query) ||
        `${surah.jumlahAyat} ayat`.includes(query) ||
        surah.tempatTurun.toLowerCase().includes(query)
    );
  });

  return (
    <MainLayout>
      <div className="mt-16" style={{ animation: "fadeIn 0.5s ease-out" }}>
        {/* Search Input */}
        <div class="flex items-center gap-2 mt-5 w-full p-2 rounded-md border border-stone-300 bg-stone-100">
          <i class="ri-search-2-line text-stone-600 font-semibold pl-2"></i>
          <input
            type="search"
            name="search"
            id="search"
            placeholder="Search..."
            class="focus:outline-none focus:ring-0 focus:border-transparent w-full [&::-webkit-search-cancel-button]:hidden"
            onInput={(e) => setSearchParams({ search: e.target.value })}
            value={searchParams.search || ""}
          />
        </div>

        {/* Display Filtered Surahs */}
        <div class="mt-5 w-full">
          {filteredSurahs().length > 0 ? (
            filteredSurahs().map((surah) => (
              <A
                href={`/surah/${surah.nomor}`}
                class="flex justify-between items-center bg-[#f1e4cc] dark:bg-[#292723] text-stone-800 dark:text-white even:bg-transparent p-2 my-1 rounded-md transition-all duration-300 ease-in-out"
              >
                <div class="flex items-center justify-between">
                  <p class="min-w-[40px] select-none">{surah.nomor}.</p>
                  <span>
                    <p class="font-semibold select-none">{surah.namaLatin} </p>
                    <p class="select-none">
                      {surah.tempatTurun} | {surah.jumlahAyat} Ayat
                    </p>
                  </span>
                </div>
                <p class="select-none">{surah.nama}</p>
              </A>
            ))
          ) : (
            <p class="text-center mt-5 text-stone-600 dark:text-stone-400">
              No results found.
            </p>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
