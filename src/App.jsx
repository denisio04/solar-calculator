import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import SchemaOrg from "./components/SchemaOrg";
import './App.css'
import Presentation from "./pages/Presentation";
import ConfigForm from "./pages/ConfigForm";
import Options from "./pages/Options";
import ByBill from "./pages/ByBill";
import ByAppliance from "./pages/ByAppliance";
import Results from "./pages/Results";
import { useContext } from "react";
import { SolarContext } from "./context/SolarContext";
import { useNavigate, useLocation } from "react-router-dom";
import LanSelector from "./components/LanSelector";

function App() {

  const { t, language, setLanguage } = useContext(SolarContext);
  
  const navigate = useNavigate();
  
  const location = useLocation();
  
  const showBackBtn = location.pathname !== '/';
  
  const handleBack = () => {
      navigate(-1);
  };

  return (
    <div className="app">
      <SchemaOrg />

      {showBackBtn && (
        <div className={"backBtn"} onClick={handleBack}
        role="button" tabIndex={0}>
            <span className={"arrow"}>← {t.common.back}</span>
        </div>
      )}

      <LanSelector
      currentLan={language}
      setLan={setLanguage}
      />

      <main>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Presentation />} />
            <Route path="/config" element={<ConfigForm />} />
            <Route path="/options" element={<Options />} />
            <Route path="/appliance" element={<ByAppliance />} />
            <Route path="/bill" element={<ByBill />} />
            <Route path="/results" element={<Results />} />
          </Route>
        </Routes>
      </main>
      <footer className={"app-footer"}>
        <p>{t.landing.footer}</p>
      </footer>
    </div>
  );
}

export default App;
