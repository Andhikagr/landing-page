import React from "react";

const InfiniteText = ({ items, speed = 80 }) => {
  const repeatedItems = [...items, ...items]; // duplikasi biar infinite smooth
  // Kata yang mau di-highlight
  const highlightWords = ["SHAWARMA", "HUMMUS", "FALAFEL"];

  return (
    <div className="relative w-full overflow-hidden ">
      <div
        className="flex items-center  whitespace-nowrap animate-scroll"
        style={{ width: "max-content", animationDuration: `${speed}s` }}
      >
        {repeatedItems.map((item, i) => {
          const highlightWord = highlightWords.find((word) =>
            item.text.includes(word)
          );

          let parts = [];
          if (highlightWord) {
            parts = item.text.split(highlightWord);
          }
          return (
            <h2
              key={i}
              className="flex-none font-[Russo_One] mx-5 font-bold text-[#013432] text-outline  tracking-wide"
            >
              {highlightWord ? (
                <>
                  {parts[0]}
                  <span className="text-white">{highlightWord}</span>
                  {parts[1]}
                </>
              ) : (
                item.text
              )}
            </h2>
          );
        })}
      </div>
    </div>
  );
};

export default InfiniteText;
