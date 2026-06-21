import "./MedicineCategories.css";
import {
  FaHeartbeat,
  FaBaby,
  FaBrain,
  FaUserNurse,
  FaNotesMedical,
  FaWheelchair
} from "react-icons/fa";

const categories = [
  {
    icon: <FaHeartbeat />,
    title: "Heart Care",
    desc: "Medicines and healthcare support."
  },
  {
    icon: <FaBaby />,
    title: "Child Care",
    desc: "Baby and child healthcare products."
  },
  {
    icon: <FaBrain />,
    title: "Mental Wellness",
    desc: "Neuro and psychiatric care support."
  },
  {
    icon: <FaUserNurse />,
    title: "Senior Care",
    desc: "Healthcare solutions for seniors."
  },
  {
    icon: <FaNotesMedical />,
    title: "Diabetes Care",
    desc: "Blood sugar management products."
  },
  {
    icon: <FaWheelchair />,
    title: "Orthopedic Care",
    desc: "Bone and joint care products."
  }
];

const MedicineCategories = () => {
  return (
    <section className="categories">

      <div className="section-title">
        <span>Healthcare Categories</span>
        <h2>Your Health, Our Priority</h2>
      </div>

      <div className="category-grid">

        {categories.map((item,index)=>(
          <div className="category-card" key={index}>
            <div className="category-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>
          </div>
        ))}

      </div>

    </section>
  );
};

export default MedicineCategories;