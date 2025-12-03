import axios from "axios";
import React, { useEffect, useState } from "react";
import logo from "../../assets/pokemon.png";

const Pokemon = () => {
  // State untuk menyimpan nama Pokémon yang dicari
  const [pokemonName, setPokemonName] = useState("pikachu");

  // State untuk menyimpan data Pokémon dari API
  const [data, setData] = useState(null);

  // State untuk menandai apakah data sedang dimuat
  const [loading, setLoading] = useState(true);

  // State untuk menyimpan pesan error, jika Pokémon tidak ditemukan
  const [error, setError] = useState(null);

  // Fungsi untuk memanggil API Pokémon
  const fetchPokemon = async (name) => {
    try {
      setLoading(true); // Set loading true saat mulai fetch
      setError(null); // Reset error setiap kali fetch baru
      const res = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}` // API Pokémon (nama dikonversi ke lowercase)
      );
      setData(res.data); // Simpan hasil response ke state data
    } catch (err) {
      setError("Pokemon not found!"); // Jika gagal, tampilkan error
      setData(null); // Kosongkan data jika gagal
    } finally {
      setLoading(false); // Matikan loading saat request selesai (baik berhasil atau gagal)
    }
  };

  // useEffect dijalankan sekali saat komponen pertama kali render
  useEffect(() => {
    fetchPokemon(pokemonName); // Memanggil fungsi fetch Pokémon dengan nama default "pikachu"
  }, []); // [] berarti hanya dijalankan sekali (componentDidMount)

  // Fungsi saat form disubmit
  const handleSubmit = (e) => {
    e.preventDefault(); // Mencegah reload halaman saat submit
    if (pokemonName) fetchPokemon(pokemonName); // Jika input ada, panggil API
  };

  // Jika sedang loading, tampilkan pesan loading
  if (loading) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div>
      <section className="min-h-screen px-[5%] bg-rose-600 py-10 flex items-center justify-center flex-col gap-10">
        <img src={logo} alt="logo" className="w-40" />
        <h2 className="text-neutral-100 text-shadow-lg max-w-[1200px] text-center text-3xl">
          FIND YOUR POKEMON
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 items-center"
        >
          <input
            type="text"
            value={pokemonName}
            onChange={(e) => setPokemonName(e.target.value)}
            placeholder="Enter Pokémon name"
            className="bg-neutral-100 py-4 px-20 rounded-xl text-center"
          />
          <button
            type="submit"
            className="bg-yellow-300 w-fit py-2 px-8 rounded-xl cursor-pointer text-neutral-700 font-bold"
          >
            Check
          </button>
        </form>

        {error && <p className="text-yellow-300">{error}</p>}

        {data && (
          <div className="flex flex-col items-center gap-5">
            <div className="flex">
              {data &&
                Object.entries(data?.sprites).map(([key, value]) => {
                  if (!value) return null;
                  return (
                    <div key={key}>
                      <img src={value} alt="" sizes="" srcset="" />
                    </div>
                  );
                })}
            </div>
            <div className="text-neutral-100">
              <h5 className="font-bold">
                Type : {data.types.map((t) => t.type.name).join(", ")}
              </h5>
              <h5 className="font-bold">
                Abilities :{" "}
                {data.abilities.map((a) => a.ability.name).join(", ")}
              </h5>
              <h6>
                Stats :{" "}
                {data.stats
                  .map((s) => `${s.stat.name}: ${s.base_stat}`)
                  .join(", ")}
              </h6>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Pokemon;
