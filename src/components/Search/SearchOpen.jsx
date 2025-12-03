import { useState, useRef, useEffect } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";

const SearchOpen = ({
  openSearch,
  setOpenSearch,
  className = "rounded-2xl transition-all duration-500 ease-in-out bg-white border-2 border-slate-300 text-theme px-2 outline-none relative placeholder:text-sm w-80",
}) => {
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
      className="flex items-center relative "
      ref={containerRef}
    >
      <div className="flex items-center  w-full gap-2 ">
        <input
          type="text"
          placeholder="Ketikkan kata kunci..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className={className}
        />

        <button
          type="button"
          className="cursor-pointer absolute right-3"
          onClick={() => setOpenSearch(true)}
        >
          <FaSearch className="text-base text-black" />
        </button>
      </div>
    </form>
  );
};

export default SearchOpen;
