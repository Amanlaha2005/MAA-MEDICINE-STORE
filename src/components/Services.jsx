import "./Services.css";

import {
  FaCapsules,
  FaHeartbeat,
  FaBaby,
  FaClinicMedical,
  FaNotesMedical,
  FaStethoscope
} from "react-icons/fa";

const Services = () => {

  const services = [
    {
      icon: <FaCapsules />,
      title: "Prescription Medicines",
      desc: "Authentic medicines from trusted pharmaceutical brands."
    },
    {
      icon: <FaHeartbeat />,
      title: "Diabetes Care",
      desc: "Products and medicines for diabetes management."
    },
    {
      icon: <FaClinicMedical />,
      title: "Thyroid Care",
      desc: "Healthcare support for thyroid patients."
    },
    {
      icon: <FaNotesMedical />,
      title: "Healthcare Products",
      desc: "Essential healthcare and wellness products."
    },
    {
      icon: <FaBaby />,
      title: "Baby Care",
      desc: "Safe and reliable products for infants."
    },
    {
      icon: <FaStethoscope />,
      title: "Doctor Consultation",
      desc: "Experienced specialist doctors available."
    }
  ];

  return (
    <section className="services" id="services">

      <div className="section-title">
        <span>Our Services</span>
        <h2>What We Offer</h2>
      </div>

      <div className="service-grid">

        {services.map((service,index)=>(
          <div className="service-card" key={index}>
            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.desc}</p>
          </div>
        ))}

      </div>

    </section>
  );
};

export default Services;