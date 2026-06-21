import "./EmergencyBanner.css";
import { FaPhoneAlt } from "react-icons/fa";

const EmergencyBanner = () => {
  return (
    <section className="emergency">

      <div className="emergency-content">
        <span>Need Urgent Assistance?</span>
        <h2>24/7 Emergency Medical Support</h2>
      </div>

      <a href="tel:9861182055" className="emergency-btn">
        <FaPhoneAlt /> Call +91 9861182055
      </a>

    </section>
  );
};

export default EmergencyBanner;