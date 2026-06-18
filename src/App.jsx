import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Navbar from "./components/layout/Navbar";
import FAQ from "./pages/FAQ";
import Guide from "./pages/Guide";
import Terms from "./pages/Terms";
import Gaming from "./pages/Gaming";

const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Navbar />
        <Routes>
          <Route path="/" element={<Gaming />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/terms" element={<Terms />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
