import "./Brands.css";

const Brands = () => {
  const brands = [
    "CIPLA",
    "SUN PHARMA",
    "ABBOTT",
    "MANKIND",
    "DR REDDY'S",
    "GSK"
  ];

  return (
    <section className="brands">

      <div className="section-title">
        <span>Trusted Brands</span>
        <h2>Brands Available At Our Store</h2>
      </div>

      <div className="brand-marquee-container">
        <div className="brand-marquee-track">
          <div className="brand-marquee-group">
            {brands.map((brand, index) => (
              <div className="brand-card" key={`group1-${index}`}>
                {brand}
              </div>
            ))}
          </div>
          <div className="brand-marquee-group">
            {brands.map((brand, index) => (
              <div className="brand-card" key={`group2-${index}`}>
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default Brands;