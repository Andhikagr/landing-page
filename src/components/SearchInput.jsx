import { useState, useRef, useEffect } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";

const SearchInput = ({ openSearch, setOpenSearch }) => {
  const [keyword, setKeyword] = useState("");
  const containerRef = useRef(null); // ref untuk seluruh search container

  const handleSearch = (e) => {
    e.preventDefault();
    if (!keyword.trim()) return;
    // router.get("/search", { s: keyword });
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpenSearch(false);
        setKeyword("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside, true); // capture phase
    return () => {
      document.removeEventListener("mousedown", handleClickOutside, true);
    };
  }, [setOpenSearch]);

  return (
    <form
      onSubmit={handleSearch}
      className="flex items-center relative"
      ref={containerRef}
    >
      <div className="flex items-center relative w-full">
        <input
          type="text"
          placeholder="Ketikkan kata kunci..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className={`transition-all duration-500 ease-in-out bg-white border-2 border-slate-300 text-theme px-2 outline-none
            ${openSearch ? "w-80 opacity-100" : "w-0 opacity-0 overflow-hidden"}
          `}
        />

        {openSearch && (
          <>
            {/* Tombol submit */}
            <button
              type="submit"
              className="absolute right-10 flex items-center justify-center h-full px-3 bg-blue-800 text-white"
            >
              Cari
            </button>

            {/* Tombol close */}
            <button
              type="button"
              className="absolute right-0 flex items-center justify-center h-full px-3 bg-[#060B18] text-white"
              onClick={() => {
                setOpenSearch(false);
                setKeyword("");
              }}
            >
              <FaTimes />
            </button>
          </>
        )}
      </div>

      {!openSearch && (
        <button
          type="button"
          className="cursor-pointer"
          onClick={() => setOpenSearch(true)}
        >
          <FaSearch className="text-base text-white" />
        </button>
      )}
    </form>
  );
};

export default SearchInput;
