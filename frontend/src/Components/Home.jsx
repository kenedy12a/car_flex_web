import { Link } from "react-router-dom"
function Home() {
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
      <div className="search-bar">
        <input type="text" placeholder="Search Your Exotic Car" />
        <button className="search-button">🔍</button>
      </div>
    </div>
  )
}

export default Home
