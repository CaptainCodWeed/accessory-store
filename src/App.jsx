import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";
import ShoppingCart from "./components/ShoppingCart";
import CartContext from "./context/CartContext";
import HomePage from "./pages/HomePage";
import JewelryPage from "./pages/JewelryPage";
import ChechoutPage from "./pages/CheckoutPage";
import DigitalPage from "./pages/DigitalPage";
import GadgetsPage from "./pages/GadgetsPage";
import PerfumesPage from "./pages/PerfumesPage";
import SunglassesPage from "./pages/SunglassesPage";
import WatchesPage from "./pages/WatchesPage";

import "./App.css";

const App = () => {
  return (
    <Router>
      <div className="font-vazir">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/jewelry" element={<JewelryPage />} />
            <Route path="/watches" element={<WatchesPage />} />
            <Route path="/sunglasses" element={<SunglassesPage />} />
            <Route path="/perfumes" element={<PerfumesPage />} />
            <Route path="/digital" element={<DigitalPage />} />
            <Route path="/gadgets" element={<GadgetsPage />} />
            <Route path="/checkout" element={<ChechoutPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};
export default App;
