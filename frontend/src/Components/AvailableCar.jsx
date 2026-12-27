import axios from 'axios'
import { useState, useEffect} from 'react'
function AvailableCar() {
  const [cars,setCars] = useState([]);
  const [rents,setRent] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  useEffect(() => {
    axios.get('http://localhost:3000/cfs/read')
    .then(res => {
      console.log(res.data)
      setCars(res.data.result || res.data)
    }).catch(err => console.log(err))
  },[]);
useEffect(() => {
  axios.get('http://localhost:3000/cfr/read')
  .then(res => {
    console.log(res.data)
    setRent(res.data.result || res.data)

  }).catch(err => console.log(err))
},[])
const handleSearch = async () => {
  if (!searchTerm.trim()) {
    setHasSearched(false);
    setSearchResults([]);
    return;
  }

  try {
    const res = await axios.get(`http://localhost:3000/api/cars/search?q=${searchTerm}`);
    setSearchResults(Array.isArray(res.data) ? res.data : []);
    setHasSearched(true);
  } catch (err) {
    console.error("Error searching cars:", err);
  }
};


  return (
    <div className="available-page">
      <div className="available-intro">
        <div>
          <h1>Our Feet</h1>
          <p className="welcome-title">
            Available <span>Cars</span>
          </p>
          <p className="welcome-msg">
            Browse our selection of reliable and affordable rental vehicles.
            whether you're looking forma compact car, a family SUV, or a luxury
            or a luxury ride- we've got you covered!
          </p>
        </div>
        <div>
          <img src="/public/welcome-banner.jpg" alt="img" />
        </div>
      </div>
<div className="search-bar">
  <input
    type="text"
    placeholder="Search Your Exotic Car"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    onKeyDown={(e) => e.key === "Enter" && handleSearch()} // Triggers search on Enter key
  />
  <button className="search-button" onClick={handleSearch}>
    🔍
  </button>
</div>

{/* car result */}
{hasSearched && (
  <div className="cars-results">
    {searchResults.length > 0 ? (
      searchResults.map((car, index) => (
        <div className="card" key={`${car.type}-${car.car_id}-${index}`}>
          <div className="card-img">
            <img src="/welcome-banner.jpg" alt={car.car_name} />
            <span className="type">{car.type}</span>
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
      <p>No cars found matching your search.</p>
    )}
  </div>
)}



      <div className="available-cards">
        {/* for sell */}
        { cars.map((car) => {
          return(
          <div className="card" key={car.car_id}>
          <div className="card-img">
            <img src="/public/welcome-banner.jpg" alt="" />
            <span className="type">For Sell</span>
          </div>
          <div className="card-content">
            <div className="card-header">
              <h2 className="car-name">{car.car_name}</h2>
              <span className="car-price"><b style={{color: 'black'}}>Price: </b>{car.price_per_car}$</span>
            </div>
            <div className="car-specs">
              <span>Available: <b>{car.available_seat}</b></span>
              <span>Condition: <b>Good</b></span>
              <span>Transimmisition: <b>{car.transmission}</b></span>
            </div>
            <div className="card-action">
              <button>But Now</button>
            </div>
          </div>
        </div>
          );
      })}
        {/* for rent */}

        {rents.map((rent) => {
          return(
        <div className="card" key={rent.car_id}>
          <div className="card-img">
            <img src="/public/welcome-banner.jpg" alt="" />
            <span className="type2">For Rent</span>
          </div>
          <div className="card-content">
            <div className="card-header">
              <h2 className="car-name">{rent.car_name}</h2>
              <span className="car-price">Price</span>
            </div>
            <div className="car-specs">
              <span>Per Day: <b>{rent.price_per_day}$</b></span>
              <span>Per Week: <b>{rent.price_per_week}$</b></span>
              <span>Per Mouth: <b>{rent.price_per_month}0$</b></span>
            </div>
            <div className="car-specs">
              <span>Available Seat: <b>{rent.available_seat}</b></span>
              <span>Condition: <b>Good</b></span>
              <span>Transmission: <b>{rent.transmission}</b></span>
            </div>
            <div className="card-action">
              <button>Rent Now</button>
            </div>
          </div>
        </div>
        
          );
       })}
      </div>
    </div>
  );
}

export default AvailableCar;
