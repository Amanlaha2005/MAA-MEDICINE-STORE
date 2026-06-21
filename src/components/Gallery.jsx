import { useState } from "react";
import "./Gallery.css";
import { FaTimes } from "react-icons/fa";

const Gallery = () => {
  const [activeImage, setActiveImage] = useState(null);

  const galleryItems = [
    {
      src: "/images/mainstore.png",
      title: "Maa Medicine Storefront",
      subtitle: "Exterior View, Jajpur Road"
    },
    {
      src: "/images/storeback.png",
      title: "Genuine Medicine Stock",
      subtitle: "Well-Stocked & Organised Shelves"
    },
    {
      src: "/images/owner.png",
      title: "Our Trusted Proprietor",
      subtitle: "Expert Guidance & Dedicated Service"
    },
    {
      src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600",
      title: "Clinical Standards",
      subtitle: "Certified & Quality-Tested Products"
    },
    {
      src: "https://images.unsplash.com/photo-1607619056574-7b8d304f3c6f?auto=format&fit=crop&q=80&w=600",
      title: "Prescription Care",
      subtitle: "Accurate Dispensation & Medication Management"
    },
    {
      src: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=600",
      title: "Essential Wellness",
      subtitle: "Wide Selection of Personal & Baby Care"
    }
  ];

  return (
    <section className="gallery" id="gallery">

      <div className="section-title">
        <span>Gallery</span>
        <h2>Inside Our Store</h2>
        <p>
          Explore our healthcare environment, authentic medicine shelves, and state-of-the-art facilities.
        </p>
      </div>

      <div className="gallery-grid">

        {galleryItems.map((item, index) => (
          <div 
            className="gallery-card" 
            key={index}
            onClick={() => setActiveImage(item.src)}
          >
            <img 
              src={item.src} 
              alt={item.title} 
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/images/default-store.png";
              }}
            />

            <div className="gallery-overlay">
              <span className="gallery-overlay-title">{item.title}</span>
              <span className="gallery-overlay-subtitle">{item.subtitle}</span>
            </div>

          </div>
        ))}

      </div>

      {activeImage && (
        <div className="lightbox-overlay" onClick={() => setActiveImage(null)}>
          <button className="lightbox-close" onClick={() => setActiveImage(null)} aria-label="Close Lightbox">
            <FaTimes />
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img 
              src={activeImage} 
              alt="Store Gallery Preview" 
              className="lightbox-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/images/default-store.png";
              }}
            />
          </div>
        </div>
      )}

    </section>
  );
};

export default Gallery;