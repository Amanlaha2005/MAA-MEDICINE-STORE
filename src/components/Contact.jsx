import "./Contact.css";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact" id="contact">

      <div className="section-title">
        <span>Contact Us</span>
        <h2>Get In Touch</h2>
      </div>

      <div className="contact-grid">

        <div className="contact-card">
          <FaPhoneAlt />
          <h3>Call Us</h3>
          <p>9861182055</p>
          <p>8637219213</p>
        </div>

        <div className="contact-card">
          <FaMapMarkerAlt />
          <h3>Address</h3>
          <p>Station Bazar</p>
          <p>Jajpur Road</p>
        </div>

        <div className="contact-card">
          <FaClock />
          <h3>Opening Hours</h3>
          <p>8:00 AM</p>
          <p>10:00 PM</p>
        </div>

      </div>

    </section>
  );
};

export default Contact;