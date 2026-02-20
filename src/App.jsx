import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

import Products from "./pages/Products";
import RawMaterials from "./pages/RawMaterials";
import Association from "./pages/Association";
import Production from "./pages/Production";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route path="/products" element={<Products />} />
        <Route path="/raw-materials" element={<RawMaterials />} />
        <Route path="/association" element={<Association />} />
        <Route path="/production" element={<Production />} />
      </Routes>
    </BrowserRouter>
  );
}
