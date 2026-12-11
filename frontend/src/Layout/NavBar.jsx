import {Link, useNavigate} from 'react-router-dom'
function NavBar() {
 const navigate = useNavigate();
  return (
    <div className='navbar'>
      <h1 id='home-page' onClick={() => navigate('/')} >Car <span>Flex</span></h1>
      <ul className='navbar_link'>
        <li><Link className='atag' to="/">Home</Link></li>
        <li><Link className='atag' to="/Component/AvailableCar">Available Car</Link></li>
        <li><Link className='atag' to="/Component/CarType">Car Type</Link></li>
        <li><Link className='atag' to="/Component/Categories">Categories</Link></li>
        <li><Link className='atag' to="/Component/Contact">Contact us</Link></li>
      </ul>
      <button>
        <li><Link className='abutton' to="/Auth/SignUp">SignUp/Login</Link></li>
      </button>
    </div>
  )
}

export default NavBar
