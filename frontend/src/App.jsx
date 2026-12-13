import {BrowserRouter,Routes,Route} from 'react-router-dom';
import NavBar from './Layout/NavBar';
import Home from './Components/Home';
import AvailableCar from './Components/AvailableCar';
import CarType from './Components/CarType';
import Categories from './Components/Categories';
import Contact from './Components/Contact';
import Signup from './Auth/Signup';
import Footer from './Layout/Footer';
function App() {
  return (
    <div>
      <BrowserRouter>
      <NavBar />
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/Component/AvailableCar" element={<AvailableCar />}/>
          <Route path="/Component/CarType" element={<CarType />}/>
          <Route path="/Component/Categories" element={<Categories />}/>
          <Route path="/Component/Contact" element={<Contact />}/>
          <Route path="/Auth/SignUp" element={<Signup />}/>
        </Routes>
      </BrowserRouter>
      <Footer />
    </div>
  )
}

export default App

