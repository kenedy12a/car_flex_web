import { Link } from "react-router-dom"
import { useState,useEffect } from "react";
function Home() {
const [counts, setCounts] = useState({ sold: 1, rented: 1, clients: 1 });

useEffect(() => {
  const timer = setInterval(() => {
    setCounts((prev) => ({
      sold: prev.sold < 100 ? prev.sold + 1 : 100,       // Igera ku 100+
      rented: prev.rented < 150 ? prev.rented + 2 : 150, // Igera ku 150+
      clients: prev.clients < 250 ? prev.clients + 3 : 250 // Igera ku 250+
    }));
  }, 20);

  return () => clearInterval(timer);
}, []);


  return (
    <div className="home-page">
      <h1>HIGH-END CAR FLEX</h1>
      <p className="welcome-title">Welcome To <span>CAR FLEX</span> Company,<br />Rent Your Perfect Ride Today</p>
      <p className="welcome-msg">
        Reliable, affordable, and hassle-free car rentals-
        <br />Welcome to your trusted
        travel partner!
      </p>
      <button className="reserve"><Link to='/component/availableCar' className='abutton'>Reserve Your Car</Link></button>
       <div className="stats-container">
<div className="stats-container">
  <div className="stat-box">
    <h2>{counts.sold === 100 ? "100+" : counts.sold}</h2>
    <p>Cars Sold</p>
  </div>

  <div className="stat-box">
    <h2>{counts.rented === 150 ? "150+" : counts.rented}</h2>
    <p>Cars Rented</p>
  </div>

  <div className="stat-box">
    <h2>{counts.clients === 250 ? "250+" : counts.clients}</h2>
    <p>Happy Clients</p>
  </div>
</div>

</div>

    </div>
  )
}

export default Home
