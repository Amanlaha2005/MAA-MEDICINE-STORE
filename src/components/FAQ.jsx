import "./FAQ.css";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const FAQ = () => {

  const [open,setOpen] = useState(null);

  const faqs = [
    {
      q:"Do you provide home delivery?",
      a:"Yes, we provide home delivery options. Contact us on WhatsApp with your prescription to check delivery availability for your specific location."
    },
    {
      q:"Can I check medicine availability online?",
      a:"Absolutely! You can check availability by sending a photo of your prescription to our WhatsApp number (+91 9861182055) and we will respond promptly."
    },
    {
      q:"Do specialist doctors visit the store?",
      a:"Yes, we host multiple specialized consulting doctors (Endocrinologist, Hepatologist, Medicine Specialist, Neuro Psychiatrist, Skin Specialist, ENT) throughout the week. Please refer to our Doctors section or call to book an appointment."
    },
    {
      q:"What are your store timings?",
      a:"We are open every day from 8:00 AM to 10:00 PM to serve your healthcare needs."
    }
  ];

  return (
    <section className="faq" id="faq">

      <div className="section-title">
        <span>FAQ</span>
        <h2>Frequently Asked Questions</h2>
        <p>Get answers to common queries regarding doctor consultations, home delivery, and medicine availability.</p>
      </div>

      <div className="faq-container">
        {faqs.map((item,index)=>(
          <div
            key={index}
            className={`faq-item ${open === index ? "active" : ""}`}
            onClick={()=>setOpen(
              open===index ? null : index
            )}
          >
            <div className="faq-question">
              <h3>{item.q}</h3>
              <FaChevronDown className="faq-icon" />
            </div>

            <div className={`faq-answer ${open === index ? "open" : ""}`}>
              <p>{item.a}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default FAQ;