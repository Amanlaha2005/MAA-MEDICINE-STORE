import "./Enquiry.css";
import { useState } from "react";

const Enquiry = () => {

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    medicine: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const sendWhatsApp = () => {

    const message =
`Hello MAA Medicine Store,

Name: ${formData.name}
Phone: ${formData.phone}

I want to check the availability of:

${formData.medicine}`;

    const url =
`https://wa.me/919861182055?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <section className="enquiry" id="enquiry">

      <div className="enquiry-content">

        <span>Medicine Enquiry</span>

        <h2>
          Check Medicine Availability Instantly
        </h2>

        <p>
          Send us your medicine name directly through WhatsApp and get a quick response.
        </p>

      </div>

      <div className="enquiry-form">

        <input
          type="text"
          placeholder="Your Name"
          name="name"
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Phone Number"
          name="phone"
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Medicine Name"
          name="medicine"
          onChange={handleChange}
        />

        <button onClick={sendWhatsApp}>
          Check Availability
        </button>

      </div>

    </section>
  );
};

export default Enquiry;