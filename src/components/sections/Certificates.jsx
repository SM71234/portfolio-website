import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";

function Certificates() {
  const certificates = [
    {
      title: "Web Development Internship",
      issuer: "Saiket Systems",
      image: "/certificates/certificate1.jpg",
    },
    {
      title: "Python Programming",
      issuer: "Certification",
      image: "/certificates/certificate2.jpg",
    },
    {
      title: "Full Stack Development",
      issuer: "Certification",
      image: "/certificates/certificate3.jpg",
    },
    {
      title: "JavaScript",
      issuer: "Certification",
      image: "/certificates/certificate4.jpg",
    },
  ];

  return (
    <section
      id="certificates"
      className="max-w-7xl mx-auto px-6 py-40"
    >
      <div className="text-center mb-20">
        <span className="text-cyan-400 uppercase tracking-[0.3em] text-sm">
          Learning Journey
        </span>

        <h2 className="text-5xl font-bold mt-4 mb-6">
          Certifications
        </h2>

        <p className="text-slate-400 max-w-3xl mx-auto text-lg">
          Certifications, internships and continuous learning that
          support my development journey.
        </p>
      </div>

      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        loop={true}
        navigation={true}
        pagination={{ clickable: true }}
        coverflowEffect={{
          rotate: 20,
          stretch: 0,
          depth: 200,
          modifier: 1,
          slideShadows: true,
        }}
        modules={[EffectCoverflow, Navigation, Pagination]}
        className="py-16"
      >
        {certificates.map((cert, index) => (
          <SwiperSlide
            key={index}
            className="!w-[350px]"
          >
            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl">

              <img
                src={cert.image}
                alt={cert.title}
                className="w-full h-[240px] object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-bold">
                  {cert.title}
                </h3>

                <p className="text-slate-400 mt-2">
                  {cert.issuer}
                </p>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default Certificates;