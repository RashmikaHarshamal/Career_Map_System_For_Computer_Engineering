import React from "react";
import "./AboutUs.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Footer from "../Footer/Footer";
import NavigationBarLogged from "../NavigationBarLogged/NavigationBarLogged";

const testimonials = [
  {
    quote: "This platform gave me a clear roadmap from college to career. I finally know what skills to focus on!",
    name: "Nadeesha G.",
    title: "Final Year Computer Engineering Student"
  },
  {
    quote: "Career Map helped me identify the exact certifications I needed. I feel much more confident now!",
    name: "Ravindu S.",
    title: "IT Graduate"
  },
  {
    quote: "The job suggestions were perfectly aligned with my skills. Amazing platform!",
    name: "Dinusha M.",
    title: "Software Engineering Undergraduate"
  }
];

const AboutUs = () => {
  return (
    <div>

    <NavigationBarLogged />

        <div className="about-us">
      <div className="section-header">
        <span className="tag">Career Paths</span>
        <h1>
          What <span className="highlight">people</span> say about <span className="highlight">us</span>!
        </h1>
        <p className="description">
          "Career Map gave me a clear path for my future. It helped me track the right skills, choose certifications,
          and find job opportunities—all in one place. It’s like having a personal career mentor!"
        </p>
      </div>

      <div className="testimonial-swiper-wrapper">
        <Swiper
          modules={[Pagination]}
          pagination={{ el: ".fixed-swiper-pagination", clickable: true }}
          spaceBetween={30}
          slidesPerView={1}
          className="testimonial-swiper"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="testimonial-card">
                <span className="quote-icon">❝</span>
                <p className="quote">{testimonial.quote}</p>
                <p className="author">{testimonial.name},</p>
                <p className="author-title">{testimonial.title}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Fixed bullets under all cards */}
        <div className="fixed-swiper-pagination" />
      </div>
    </div>

    <Footer />

    </div>

  );
};

export default AboutUs;
