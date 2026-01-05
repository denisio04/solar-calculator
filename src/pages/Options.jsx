import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { SolarContext } from "../context/SolarContext";
import styles from "./Options.module.css"

function Options () {
    const navigate = useNavigate();
    const { t, resetConsumptionData } = useContext(SolarContext);

    const handleSelection = (path) => {
        resetConsumptionData();
        navigate(path);
    }

    return(
        <div className={styles.options}>
            <div className={styles.text}>
                <h3>{t.options.title}</h3>
            </div>
        
            <div className={styles.optionButtonsContainer}>
                <div className={styles.option1}>
                    <button className={styles.btn} onClick={() => handleSelection('/bill')}>
                        {t.options.byBill}
                    </button>
                </div>
                <div className={styles.option2}>
                    <button className={styles.btn} onClick={() => handleSelection('/appliance')}>
                        {t.options.byAppliance}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Options;