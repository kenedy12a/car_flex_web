import { useState, useEffect, useRef } from 'react';
import axios from 'axios';

function Categories() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryCars, setCategoryCars] = useState([]);
  const [loading, setLoading] = useState(false);

  const carsSectionRef = useRef(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/categories');
        const catsList = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data.result)
            ? res.data.result
            : [];

        setCategories(catsList);
      } catch (err) {
        console.error("Error fetching categories:", err);
        setCategories([]);
      }
    };

    fetchCategories();
  }, []);

  const handleExploreCategory = async (category) => {
    setSelectedCategory(category);
    setLoading(true);

    try {
      const res = await axios.get(`http://localhost:3000/api/categories/${category.category_id}/cars`);
      const carsList = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.result)
          ? res.data.result
          : [];

      setCategoryCars(carsList);

      setTimeout(() => {
        carsSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error("Error fetching category cars:", err);
      setCategoryCars([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="category-page">
      <div className="category-header-title">
        <h2>Browse By Category</h2>
        <p>Choose a vehicle style that fits your journey</p>
      </div>

      {/* 1. AMA-CARDS YA CATEGORIES (Hano dukoresha cat.category_image) */}
      <div className="category-grid">
        {categories.length > 0 ? (
          categories.map((cat) => (
            <div
              key={cat.category_id}
              className={`cat-card ${selectedCategory?.category_id === cat.category_id ? 'active-cat' : ''}`}
            >
              <div className="cat-card-img">
                <img 
                  src={cat.category_image || '/welcome-banner.jpg'} 
                  alt={cat.category_name} 
                />
                <div className="cat-overlay"></div>
              </div>

              <div className="cat-card-body">
                <h3>{cat.category_name}</h3>
                <p>Explore our collection of {cat.category_name} vehicles</p>
                <button
                  className="cat-explore-btn"
                  onClick={() => handleExploreCategory(cat)}
                >
                  Explore Cars &rarr;
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>Loading categories...</p>
        )}
      </div>

      {/* 2. IMODOKA ZIRI MURI CATEGORY YATORANYIJWE (Hano dukoresha car.car_image) */}
      {selectedCategory && (
        <div className="selected-category-results" ref={carsSectionRef}>
          <div className="results-banner">
            <h3>
              Showing Cars in <span>{selectedCategory.category_name}</span>
            </h3>
            <button className="close-results-btn" onClick={() => setSelectedCategory(null)}>
              Close ✕
            </button>
          </div>

          <div className="available-cards">
            {loading ? (
              <p>Loading cars...</p>
            ) : categoryCars.length > 0 ? (
              categoryCars.map((car, index) => (
                <div className="card" key={`${car.type}-${car.car_id}-${index}`}>
                  <div className="card-img">
                    <img 
                      src={car.car_image || '/welcome-banner.jpg'} 
                      alt={car.car_name} 
                    />
                    <span className={car.type === 'For Sale' ? 'type' : 'type2'}>
                      {car.type}
                    </span>
                  </div>
                  <div className="card-content">
                    <div className="card-header">
                      <h2 className="car-name">{car.car_name}</h2>
                      <span className="car-price">
                        <b style={{ color: 'black' }}>Price: </b>
                        {car.price}$ {car.type === 'For Rent' ? '/day' : ''}
                      </span>
                    </div>
                    <div className="car-specs">
                      <span>Available: <b>{car.available_seat}</b></span>
                      <span>Condition: <b>Good</b></span>
                      <span>Transmission: <b>{car.transmission}</b></span>
                    </div>
                    <div className="card-action">
                      <button>{car.type === 'For Sale' ? 'Buy Now' : 'Rent Now'}</button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p>No cars available in {selectedCategory.category_name} yet.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Categories;
