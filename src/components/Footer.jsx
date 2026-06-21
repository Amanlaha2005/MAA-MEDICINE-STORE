import "./Footer.css";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaFacebook,
  FaInstagram
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-col">

          <h2>💊 MAA MEDICINE STORE</h2>

          <p>
            Your trusted healthcare partner providing
            genuine medicines and healthcare solutions.
          </p>

        </div>

        <div className="footer-col">

          <h3>Quick Links</h3>

          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#doctors">Doctors</a>
          <a href="#gallery">Gallery</a>

        </div>

        <div className="footer-col">

          <h3>Contact</h3>

          <p>
            <FaPhoneAlt />
            9861182055
          </p>

          <p>
            <FaPhoneAlt />
            8637219213
          </p>

          <p>
            <FaMapMarkerAlt />
            Station Bazar, Jajpur Road
          </p>

        </div>

        <div className="footer-col">

          <h3>Follow Us</h3>

          <div className="social-icons">

            <a href="#">
              <FaWhatsapp />
            </a>

            <a href="#">
              <FaFacebook />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

          </div>

        </div>

      </div>

      <div className="footer-bottom">
        © 2026 MAA MEDICINE STORE | All Rights Reserved
      </div>

    </footer>
  );
};

export default Footer;