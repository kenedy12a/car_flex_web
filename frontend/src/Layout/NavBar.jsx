import {Link, useNavigate} from 'react-router-dom'
import { useState } from 'react';
function NavBar() {
 const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

const toggleMenu = () => {
    setMenuOpen(prev => !prev);
};

  const closeMenu = () => {
    setMenuOpen(false);
  };



  return (
    <div className='navbar'>
      <h1 id='home-page' onClick={() => {navigate('/'); closeMenu()}} >Car <span>Flex</span></h1>
      <div className='menu-icon' onClick={toggleMenu}>
        {menuOpen ? '✖' : '☰'}
      </div>
      <ul className={menuOpen ? "navbar_link active" : "navbar_link"}>
        <li><Link className='atag' to="/" onClick={closeMenu}>Home</Link></li>
        <li><Link className='atag' to="/Component/AvailableCar" onClick={closeMenu}>Available Car</Link></li>
        <li><Link className='atag' to="/Component/CarType" onClick={closeMenu}>Car Type</Link></li>
        <li><Link className='atag' to="/Component/Categories" onClick={closeMenu}>Categories</Link></li>
        <li><Link className='atag' to="/Component/Contact" onClick={closeMenu}>Contact us</Link></li>
      </ul>
      <button>
        <li><Link className='abutton' to="/Auth/SignUp">SignUp/Login</Link></li>
      </button>
    </div>
  )
}

export default NavBar
