import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Service from "./pages/Services";
import Products from "./pages/Products";
import Booking from "./pages/Booking";
import Gallery from "./pages/Gallery";
import SellProduct from "./pages/sellProduct";
import ContactUs from "./pages/ContactUs";
import Footer from "./pages/Footer";
import CustomCursor from "./components/CustomCursor";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <CustomCursor/> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/products" element={<Products />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/sell-product" element={<SellProduct />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;