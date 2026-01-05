import { translations } from "../data/translations";
import { useState, createContext, useMemo } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const SolarContext = createContext();

export const SolarProvider = ({ children }) => {
    const [language, setLanguage] = useState('en'); 
    
    const t = translations[language];

    const [appliances, setAppliances] = useState([]); 
    const [bills, setBills] = useState([]); 
    const [billQuantity, setBillQuantity] = useState("");

    const [systemConfig, setSystemConfig] = useState({
        hsp: "",
        voltage: "",
        capacity: "",
        panelPower: "",
        autonomy: ""
    });

    const resetCalculator = () => {
        setAppliances([]);
        setBills([]);
        setBillQuantity("");
        setSystemConfig({
            hsp: "",
            voltage: "",
            capacity: "",
            panelPower: "",
            autonomy: ""
        });
    };

    const resetConsumptionData = () => {
        setAppliances([]);
        setBills([]);
        setBillQuantity("");
    };

    const data = useMemo(() => ({
        language,
        setLanguage,
        t, 
        appliances,
        setAppliances,
        bills,
        setBills,
        billQuantity,
        setBillQuantity,
        systemConfig,
        setSystemConfig,
        resetCalculator,
        resetConsumptionData
    }), [language, t, appliances, bills, billQuantity, systemConfig]);

    return(
        <SolarContext.Provider value={data}>
            {children}
        </SolarContext.Provider>
    );
}
