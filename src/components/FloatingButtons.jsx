import "./FloatingButtons.css";
import {
  FaPhoneAlt,
  FaWhatsapp
} from "react-icons/fa";

const FloatingButtons = () => {
  return (
    <div className="floating-buttons">

      <a
        href="tel:9861182055"
        className="call-float"
      >
        <FaPhoneAlt />
        <span>Call Now</span>
      </a>

      <a
        href="https://wa.me/919861182055"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
      >
        <FaWhatsapp />
        <span>WhatsApp</span>
      </a>

    </div>
  );
};

export default FloatingButtons;