import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { FaLongArrowAltLeft, FaLongArrowAltRight } from "react-icons/fa";
import { FaArrowDownLong } from "react-icons/fa6";
import { motion } from "motion/react";

// SlidesImages sekarang menerima array HeroSlide yang hanya berisi path gambar
const SlidesImages = ({ HeroSlide }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const handleScrollDown = () => {
    // Cari elemen tujuan dengan id="tag"
    const taglineSection = document.getElementById("tag");
    if (!taglineSection) return; // kalau tidak ada, hentikan fungsi

    // Posisi scroll saat ini (px)
    const start = window.scrollY;

    // Hitung posisi elemen secara absolute terhadap dokumen
    // getBoundingClientRect().top = posisi relatif terhadap layar
    // ditambah scrollY = posisi absolute
    const offset = -80;
    const end = taglineSection.getBoundingClientRect().top + start + offset;

    // Lama animasi dalam ms (1.5 detik)
    const duration = 1500;

    // Waktu mulai animasi dengan presisi tinggi
    const startTime = performance.now();

    // Fungsi animasi yang dipanggil setiap frame
    const animateScroll = (currentTime) => {
      // Hitung waktu yang sudah berlalu
      const elapsed = currentTime - startTime;

      // Progress animasi 0 → 1
      const progress = Math.min(elapsed / duration, 1);

      // Easing cubic in-out (gerak pelan → cepat → pelan)
      const ease =
        progress < 0.5
          ? 4 * progress * progress * progress // fase awal
          : 1 - Math.pow(-2 * progress + 2, 3) / 2; // fase akhir

      // Update posisi scroll tiap frame
      window.scrollTo(0, start + (end - start) * ease);

      // Jika animasi belum selesai, lanjutkan ke frame selanjutnya
      if (elapsed < duration) requestAnimationFrame(animateScroll);
    };

    // Mulai animasi
    requestAnimationFrame(animateScroll);
  };

  return (
    <Swiper
      key={HeroSlide.length}
      modules={[EffectFade, Navigation, Autoplay, Pagination]}
      loop={true}
      autoplay={{ delay: 8000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      slidesPerView={1}
      speed={1000}
      className="h-screen w-screen"
      effect="fade"
      onSwiper={(swiper) => {
        setTimeout(() => {
          if (swiper.params) {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.destroy();
            swiper.navigation.init();
            swiper.navigation.update();
          }
        });
      }}
    >
      {HeroSlide.map((image, index) => (
        <SwiperSlide key={index}>
          <div
            className="bg-cover bg-top h-screen w-full flex relative "
            style={{ backgroundImage: `url(${image})` }}
          >
            <div className="absolute inset-0 bg-linear-to-b from-black/70 via-transparent to-black/20 "></div>

            {/* Tombol scroll down */}
            <motion.div
              className="absolute bottom-16 left-1/2 -translate-x-1/2 bg-neutral-100 p-4 rounded-full flex flex-col items-center shadow-lg cursor-pointer z-30 "
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              onClick={handleScrollDown}
            >
              <FaArrowDownLong className="text-blue-900 pointer-events-auto" />
            </motion.div>
          </div>
        </SwiperSlide>
      ))}

      {/* Custom navigation buttons */}
      <button
        ref={prevRef}
        className="custom-prev absolute top-1/2 left-5 z-20 bg-black/50 text-stone-200 rounded-full p-2 border-2 border-stone-200 transform -translate-y-1/2 cursor-pointer active:scale-110 transition-all ease-in-out duration-300 hover:border-amber-300 hover:text-white-800"
      >
        <FaLongArrowAltLeft size={22} />
      </button>
      <button
        ref={nextRef}
        className="custom-next absolute top-1/2 right-8 z-20 transform -translate-y-1/2 bg-black/50 text-stone-200 rounded-full p-2 border-2 border-stone-200 cursor-pointer active:scale-110 transition-all ease-in-out duration-300 hover:border-amber-300 hover:text-white-800"
      >
        <FaLongArrowAltRight size={22} />
      </button>
    </Swiper>
  );
};

export default SlidesImages;
