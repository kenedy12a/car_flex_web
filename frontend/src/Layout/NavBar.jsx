import {Link} from 'react-router-dom'
function NavBar() {
  return (
    <div className='navbar'>
      <h1>Car <span>Flex</span></h1>
      <ul className='navbar_link'>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/Component/AvailableCar">Available Car</Link></li>
        <li><Link to="/Component/CarType">Car Type</Link></li>
        <li><Link to="/Component/Categories">Categories</Link></li>
        <li><Link to="/Component/Contact">Contact us</Link></li>
      </ul>
      <button>
        <li><Link to="/Auth/SignUp">SignUp/Login</Link></li>
      </button>
    </div>
  )
}

export default NavBar
