import { p } from "motion/react-client";
import React, { useEffect, useState } from "react";

const HeroLat = () => {
  const student = [
    { id: 1, name: "Alice", grade: 90 },
    { id: 2, name: "Bob", grade: 75 },
    { id: 3, name: "Charlie", grade: 85 },
  ];

  const book = [
    { id: 1, title: "React Basics" },
    { id: 2, title: "Advanced React" },
    { id: 3, title: "JavaScript Guide" },
  ];
  const [query, setQuery] = useState("");
  const filterBook = book.filter((book) =>
    book.title.toLowerCase().includes(query.toLowerCase())
  );
  const filterBooks = query
    ? book.filter((book) =>
        book.title.toLowerCase().includes(query.toLowerCase())
      )
    : [];
  const [showDetails, setShowDetails] = useState({});
  const toogleDetails = (id) => {
    setShowDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const studentDet = [
    { id: 1, name: "Alice", grade: 90, age: 20 },
    { id: 2, name: "Bob", grade: 75, age: 21 },
    { id: 3, name: "Charlie", grade: 85, age: 19 },
  ];

  // [] → urutan/daftar → array → pakai .map()

  // {} → key/value → object → pakai Object.entries() kalau mau loop

  // fecth from api
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPokemon = async () => {
    setLoading(true);
    setError(null);
    try {
      // const response = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon-species/aegislash"
      );
      // const response = await fetch(
      //   "https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0"
      // );
      if (!response.ok) throw new Error("failed");

      const data = await response.json();
      setPokemon(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  return (
    <div>
      <section className="min-h-screen bg-blue-900 text-neutral-100 flex items-center justify-center">
        {/* <ul className="grid grid-cols-3 gap-10">
          {student
            .filter((stu) => stu.grade > 80)
            .map((stu, i) => {
              return (
                <li key={i} className="flex gap-3">
                  <h5>{stu.id}</h5>
                  <h5>{stu.name}</h5>
                  <h5>{stu.grade}</h5>
                </li>
              );
            })}
        </ul> */}
        {/* <div className="flex flex-col gap-10">
          <input
            type="text"
            placeholder="search book"
            value={query}
            onChange={(s) => setQuery(s.target.value)}
            className="mr-10 border-2 p-2 rounded-xl"
          />
          <ul className="flex flex-col gap-10">
            {filterBooks.map((book, idx) => {
              return (
                <li key={idx}>
                  <p>{book.title}</p>
                </li>
              );
            })}
          </ul>
        </div> */}
        {/* <div className="flex flex-col gap-10">
          <ul className="flex gap-10">
            {studentDet.map((student, idx) => {
              return (
                <li key={idx}>
                  <p>{student.name}</p>
                  <button onClick={() => toogleDetails(student.id)}>
                    {setShowDetails[student.id] ? "Hide" : "Show"}
                  </button>
                  {showDetails[student.id] && (
                    <div>
                      <p>{student.grade}</p>
                      <p>{student.age}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div> */}

        {/* <div>
          <h2>{pokemon?.name}</h2>
          <div className="flex">
            {pokemon &&
              Object.entries(pokemon?.sprites).map(([key, value]) => {
                if (!value) return null;
                return (
                  <div key={key}>
                    <img src={value} alt="" sizes="" srcset="" />
                  </div>
                );
              })}
          </div>
        </div> */}
        {/* <ul className="grid grid-cols-10 gap-2">
          {pokemon?.results?.map((item, idx) => {
            return (
              <li key={idx}>
                <p className="text-white">{item.name}</p>
              </li>
            );
          })}
        </ul> */}
        {/* <ul className="grid grid-cols-5 gap-2">
          {pokemon?.results
            ?.filter((item) => item.name.toLowerCase().startsWith("a"))
            .map((item, idx) => {
              return (
                <li key={idx}>
                  <p className="text-white">{item.name}</p>
                </li>
              );
            })}
        </ul> */}
        <div className="grid grid-cols-5 gap-2">
          {pokemon?.names.map((item, idx) => {
            return (
              <div key={idx} className="border border-white p-8">
                <p className="text-white">{item.name}</p>
                <p className="text-white">{item.language.name}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default HeroLat;
