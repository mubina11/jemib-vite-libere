import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Catalogue from "./pages/Catalogue.jsx";
import AdoptVineyard from "./pages/AdoptVineyard.jsx";
import About from "./pages/About.jsx";
import Contacts from "./pages/Contacts.jsx";
import NotFound from "./pages/NotFound.jsx";
import Experiences from "./pages/Experiences";
import Checkout from "./pages/Checkout.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalogue" element={<Catalogue />} />
        <Route path="adopt" element={<AdoptVineyard />} />
        <Route path="experiences" element={<Experiences />} />
        <Route path="about" element={<About />} />
        <Route path="contacts" element={<Contacts />} />
        <Route path="*" element={<NotFound />} />
        <Route path="checkout" element={<Checkout />} />

      </Route>
    </Routes>
  );
}
