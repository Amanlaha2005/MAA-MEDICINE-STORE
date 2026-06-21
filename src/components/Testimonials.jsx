import "./Testimonials.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const Testimonials = () => {

  const reviews = [
    {
      name: "Rahul Kumar",
      review: "Excellent service and genuine medicines. The pharmacists are highly knowledgeable and always guide me properly with dosage details."
    },
    {
      name: "Priya Das",
      review: "One of the most trusted medicine stores in Jajpur Road. They have visiting doctors weekly, which makes consulting experts very easy."
    },
    {
      name: "Amit Singh",
      review: "Quick service and medicine availability is always perfect. I sent them my prescription on WhatsApp and it was ready in minutes."
    },
    {
      name: "Debashis Mohanty",
      review: "Very professional staff and clean environment. They always give the exact medicine prescribed and offer fair discounts too."
    },
    {
      name: "Lipsa Priyadarshini",
      review: "Customer service is top-notch. They call back immediately for WhatsApp inquiries and guide us with respect and care."
    }
  ];

  return (
    <section className="testimonial" id="testimonials">

      <div className="section-title">
        <span>Testimonials</span>
        <h2>What Our Customers Say</h2>
        <p>Read review feedback from local residents who trust us with their prescriptions and family healthcare needs.</p>
      </div>

      <div className="testimonials-slider-container">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            }
          }}
          className="testimonials-swiper"
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={index}>
              <div className="review-card glass-card">
                <div className="quote-icon">
                  <FaQuoteLeft />
                </div>

                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>

                <p className="review-text">"{review.review}"</p>

                <h3 className="reviewer-name">{review.name}</h3>
                <span className="reviewer-label">Verified Customer</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

    </section>
  );
};

export default Testimonials;