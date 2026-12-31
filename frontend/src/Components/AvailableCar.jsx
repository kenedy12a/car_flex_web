import axios from 'axios';
import { useState, useEffect } from 'react';


const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function AvailableCar() {
  const [cars, setCars] = useState([]);
  const [rents, setRent] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [searchResults, setSearchResults] = useState([]);

  const fallbackImage = '/welcome-banner.jpg';

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallbackImage;
  };

  useEffect(() => {
    axios.get(`${API_URL}/cfs/read`)
      .then(res => {
        console.log('Cars for sale:', res.data);
        setCars(res.data.result || res.data);
      })
      .catch(err => console.error('Sale cars error:', err));
  }, []);

  useEffect(() => {
    axios.get(`${API_URL}/cfr/read`)
      .then(res => {
        console.log('Cars for rent:', res.data);
        setRent(res.data.result || res.data);
      })
      .catch(err => console.error('Rental cars error:', err));
  }, []);

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setHasSearched(false);
      setSearchResults([]);
      return;
    }

    try {
      const res = await axios.get(
        `${API_URL}/api/cars/search?q=${encodeURIComponent(searchTerm.trim())}`
      );

      console.log('Search results:', res.data);

      setSearchResults(
        Array.isArray(res.data)
          ? res.data
          : res.data.result || []
      );

      setHasSearched(true);
    } catch (err) {
      console.error('Error searching cars:', err);
    }
  };

  const getCarImage = (car) => {
    const image = car.car_image;

    if (!image || typeof image !== 'string' || !image.trim()) {
      return fallbackImage;
    }

    return image.trim();
  };

  return (
    <div className="available-page">

      <div className="available-intro">
        <div>
          <h1>Our Fleet</h1>

          <p className="welcome-title">
            Available <span>Cars</span>
          </p>

          <p className="welcome-msg">
            Browse our selection of reliable and affordable rental vehicles.
            Whether you're looking for a compact car, a family SUV, or a
            luxury ride, we've got you covered!
          </p>
        </div>

        <div>
          <img
            src={fallbackImage}
            alt="Available cars"
          />
        </div>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search Your Exotic Car"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />

        <button className="search-button" onClick={handleSearch}>
          🔍
        </button>
      </div>

      {/* Search Results */}
      {hasSearched && (
        <div className="cars-results">
          {searchResults.length > 0 ? (
            searchResults.map((car, index) => (
              <div
                className="card"
                key={`${car.type}-${car.car_id}-${index}`}
              >
                <div className="card-img">
                  <img 
                    src={getCarImage(car)} 
                    alt={car.car_name} 
                    onError={handleImageError}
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
                      {car.price ?? car.price_per_car ?? car.price_per_day}$
                      {car.type === 'For Rent' ? '/day' : ''}
                    </span>
                  </div>

                  <div className="car-specs">
                    <span>
                      Available: <b>{car.available_seat}</b>
                    </span>

                    <span>
                      Condition: <b>Good</b>
                    </span>

                    <span>
                      Transmission: <b>{car.transmission}</b>
                    </span>
                  </div>

                  <div className="card-action">
                    <button>
                      {car.type === 'For Sale' ? 'Buy Now' : 'Rent Now'}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No cars found matching your search.</p>
          )}
        </div>
      )}

      {/* All Available Cars */}
      <div className="available-cards">

        {/* Cars for Sale */}
        {cars.map((car) => (
          <div className="card" key={`sale-${car.car_id}`}>
            <div className="card-img">
              <img 
                src={getCarImage(car)} 
                alt={car.car_name} 
                onError={handleImageError}
              />
              <span className="type">For Sale</span>
            </div>

            <div className="card-content">
              <div className="card-header">
                <h2 className="car-name">{car.car_name}</h2>

                <span className="car-price">
                  <b style={{ color: 'black' }}>Price: </b>
                  {car.price_per_car}$
                </span>
              </div>

              <div className="car-specs">
                <span>
                  Available: <b>{car.available_seat}</b>
                </span>

                <span>
                  Condition: <b>Good</b>
                </span>

                <span>
                  Transmission: <b>{car.transmission}</b>
                </span>
              </div>

              <div className="card-action">
                <button>Buy Now</button>
              </div>
            </div>
          </div>
        ))}

        {/* Cars for Rent */}
        {rents.map((rent) => (
          <div className="card" key={`rent-${rent.car_id}`}>
            <div className="card-img">
              <img
                src={getCarImage(rent)}
                alt={rent.car_name}
                onError={handleImageError}
              />

              <span className="type2">For Rent</span>
            </div>

            <div className="card-content">
              <div className="card-header">
                <h2 className="car-name">{rent.car_name}</h2>
                <span className="car-price">Price</span>
              </div>

              <div className="car-specs">
                <span>
                  Per Day: <b>{rent.price_per_day}$</b>
                </span>

                <span>
                  Per Week: <b>{rent.price_per_week}$</b>
                </span>

                <span>
                  Per Month: <b>{rent.price_per_month}$</b>
                </span>
              </div>

              <div className="car-specs">
                <span>
                  Available Seat: <b>{rent.available_seat}</b>
                </span>

                <span>
                  Condition: <b>Good</b>
                </span>

                <span>
                  Transmission: <b>{rent.transmission}</b>
                </span>
              </div>

              <div className="card-action">
                <button>Rent Now</button>
              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default AvailableCar;
