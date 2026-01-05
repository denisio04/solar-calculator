import { useContext, useState, useMemo } from "react";
import { SolarContext } from "../context/SolarContext";
import { calculateDailyConsumption, calculateSolarSystem } from "../utils/solarCalculator";
import styles from "./Results.module.css"
import { useNavigate } from "react-router-dom";

function Results() {
    const navigate = useNavigate();
    const { t, bills, appliances, systemConfig, resetConsumptionData } = useContext(SolarContext);
    const [detailView, setDetailView] = useState(null);

    const results = useMemo(() => {
        if (!systemConfig) return null;

        const consumption = calculateDailyConsumption(appliances, bills);
        return calculateSolarSystem(consumption, systemConfig, appliances.length > 0 ? appliances : null);
    }, [appliances, bills, systemConfig]);

    if (!results) {
        return (
            <div className={styles.noData}>
                <h3>{t.results.noData}</h3>
                <div>
                    <p>{t.results.reconfigure}</p>
                    <button className={styles.btnBack} onClick={()=> navigate('/config')}>{t.results.back}</button>
                </div>
                <div></div>
                <div></div>
            </div>
        );
    }

    const { dailyConsumption, neededPanels, neededBatteries, suggestedInverter } = results;
    const isFromBill = appliances.length === 0;

    const handleInverterClick = () => {
        let message = t.results.details.inverter;
        if (isFromBill) {
            message += `\n\n${t.results.details.otherMethod}`;
        }
        setDetailView(message);
    };

    const handleSelection = (path) => {
        resetConsumptionData();
        navigate(path);
    }

    return(
        <div className={styles.results}>
            
            <h3>{t.results.title}</h3>

            <p><strong>{t.results.dailyConsumption}:</strong> {Math.round(dailyConsumption)} Wh</p>
            <div className={styles.listContainer}>
                <h4>{t.results.recommended}</h4>
                <ul className={styles.lista}>
                    
                    <li onClick={() => setDetailView(t.results.details.panels)}>
                        <strong>{t.results.panels} ({systemConfig.panelPower}W)<br/></strong> 
                        {neededPanels} {t.results.units}
                    </li>
                    
                    <li onClick={() => setDetailView(t.results.details.batteries)}>
                        <strong>{t.results.batteries} ({systemConfig.voltage}V {systemConfig.capacity}Ah)<br/></strong> 
                        {neededBatteries} {t.results.units}
                    </li>
                    
                    <li onClick={handleInverterClick}>
                        <strong>{t.results.inverter}<br/></strong> 
                        {t.results.atLeast} {Math.round(suggestedInverter)} W
                    </li>
                </ul>
            </div>
            <div className={styles.textField}>
                <div className={styles.text}>
                    {detailView ? (
                        <div className={styles.detailView}>
                            <p>{detailView}</p>
                            {isFromBill && detailView.includes(t.results.details.inverter) && (
                                <button 
                                    className={styles.btnMethodChange}
                                    onClick={() => handleSelection('/appliance')}
                                >
                                    {t.results.goToAppliance}
                                </button>
                            )}
                        </div>
                    ) : (
                        <p style={{opacity: 0.5}}>{t.results.clickSeeDetails}</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Results;