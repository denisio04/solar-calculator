import { useContext, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { SolarContext } from "../context/SolarContext";
import styles from "./ByAppliance.module.css";

function ByAppliance() {
    const navigate = useNavigate();
    const { t } = useContext(SolarContext);
    
    const { appliances, setAppliances } = useContext(SolarContext);
    
    const [applianceName, setApplianceName] = useState("");
    const [watts, setWatts] = useState("");
    const [hours, setHours] = useState("");
    
    const [error, setError] = useState({});
    const inputRefs = useRef({});

    const fieldOrder = ['applianceName', 'watts', 'hours'];

    const handleNameChange = (e) => {
        setApplianceName(e.target.value);
        if(error.applianceName) setError(prev => ({ ...prev, applianceName: "" }));
    };

    const handleWattsChange = (e) => {
        const val = e.target.value;
        if(val < 0) return; 
        setWatts(val);
        if(error.watts) setError(prev => ({ ...prev, watts: "" }));
    };

    const handleHoursChange = (e) => {
        const val = e.target.value;
        if(val < 0) return;
        setHours(val);
        if(error.hours) setError(prev => ({ ...prev, hours: "" }));
    };

    const handleKeyDown = (e, currentField) => {
        if(e.key === "Enter") {
            e.preventDefault();
            
            if (currentField === 'hours') {
                addAppliance();
            } else {
                const currentIndex = fieldOrder.indexOf(currentField);
                const nextField = fieldOrder[currentIndex + 1];
                if (inputRefs.current[nextField]) {
                    inputRefs.current[nextField].focus();
                }
            }
        }
    };

    const addAppliance = (e) => {
        if(e) e.preventDefault();
        
        const newErrors = {};

        if(!applianceName.trim()) {
            newErrors.applianceName = t.byAppliance.errors.nameRequired;
        }

        if(!watts) {
            newErrors.watts = t.byAppliance.errors.wattsRequired;
        }

        if (parseFloat(watts) <= 0)
            newErrors.watts = t.byAppliance.errors.wattsGreater0;

        if(!hours) {
            newErrors.hours = t.byAppliance.errors.hoursRequired;
        }

        if(parseFloat(hours) < 1 || parseFloat(hours) > 24) {
            newErrors.hours = t.byAppliance.errors.hoursBetween;
        }

        if(Object.keys(newErrors).length > 0) {
            setError(newErrors);

            if(newErrors.applianceName) inputRefs.current['applianceName'].focus();
            else if(newErrors.watts) inputRefs.current['watts'].focus();
            else if(newErrors.hours) inputRefs.current['hours'].focus();
            return;
        }

        const newAppliance = {
            id: Date.now(),
            name: applianceName.trim(),
            watts: parseFloat(watts),
            hours: parseFloat(hours)
        };

        setAppliances([...appliances, newAppliance]);
        
        setApplianceName("");
        setWatts("");
        setHours("");
        setError({});

        inputRefs.current['applianceName'].focus();
    };

    const deleteAppliance = (id) => {
        setAppliances(appliances.filter(appliance => appliance.id !== id));
    };

    const validateAndContinue = () => {
        if(appliances.length === 0) {
            setError({ general: t.byAppliance.errors.addAtLeastOne });
            return;
        }
        navigate("/results");
    };

    return(
        <div className={styles.appliance}>
            <div className={styles.title}>
                <h3>{t.byAppliance.title}</h3>
            </div>
            
            <div className={styles.container}>
                <div className={styles.formContainer}>
                    
                    
                    <form className={styles.form}> 
                        <div className={styles.inputGroup}>
                            <label>{t.byAppliance.applianceName}: </label>
                            <div className={styles.inputWrapper}>
                                <input 
                                    name="applianceName"
                                    type="text" 
                                    placeholder={t.byAppliance.placeholder.applianceName} 
                                    value={applianceName} 
                                    onChange={handleNameChange}
                                    onKeyDown={(e) => handleKeyDown(e, 'applianceName')}
                                    ref={el => inputRefs.current['applianceName'] = el}
                                    className={error.applianceName ? styles.inputError : ''}
                                />
                                {error.applianceName && <span className={styles.errorMsg}>{error.applianceName}</span>}
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label>{t.byAppliance.watts}: </label>
                            <div className={styles.inputWrapper}>
                                <input 
                                    name="watts"
                                    type="number" 
                                    min="0"
                                    placeholder={t.byAppliance.placeholder.consumption} 
                                    value={watts} 
                                    onChange={handleWattsChange}
                                    onKeyDown={(e) => handleKeyDown(e, 'watts')}
                                    ref={el => inputRefs.current['watts'] = el}
                                    className={error.watts ? styles.inputError : ''}
                                />
                                {error.watts && <span className={styles.errorMsg}>{error.watts}</span>}
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label>{t.byAppliance.hours}: </label>
                            <div className={styles.inputWrapper}>
                                <input 
                                    name="hours"
                                    type="number"
                                    min="0"
                                    max="24" 
                                    placeholder={t.byAppliance.placeholder.hours} 
                                    value={hours} 
                                    onChange={handleHoursChange}
                                    onKeyDown={(e) => handleKeyDown(e, 'hours')}
                                    ref={el => inputRefs.current['hours'] = el}
                                    className={error.hours ? styles.inputError : ''}
                                />
                                {error.hours && <span className={styles.errorMsg}>{error.hours}</span>}
                            </div>
                        </div>

                        <button 
                            type="button" 
                            className={styles.btn} 
                            onClick={addAppliance}
                        >
                            {t.byAppliance.addBtn}
                        </button> 

                    </form>
                </div>

                <div className={styles.listContainer}>
                    <div className={styles.listHeader}>
                        <span className={styles.item}>{t.byAppliance.listHeader.item}</span>
                        <span className={styles.power}>{t.byAppliance.listHeader.consumption}</span>
                        <span className={styles.hours}>{t.byAppliance.listHeader.hours}</span>
                        <span>{t.byAppliance.listHeader.action}</span>
                    </div>
                    
                    <div className={styles.listContent}>
                        {appliances.map((appliance) => (
                            <div className={styles.listRow} key={appliance.id}>
                                <span className={styles.nombre}>{appliance.name.charAt(0).toUpperCase() + appliance.name.slice(1).toLowerCase()}</span>
                                <span className={styles.watts}>{appliance.watts} W</span>
                                <span className={styles.horas}>{appliance.hours} h</span>
                                <button
                                    type="button"
                                    className={styles.delBtn}
                                    onClick={() => deleteAppliance(appliance.id)}
                                >
                                    —
                                </button>
                            </div>
                        ))}
                        {appliances.length === 0 && <p style={{textAlign:'center', opacity:0.5, padding:'1rem'}}>{t.byAppliance.emptyList}</p>}
                    </div>
                </div>
            </div>

            {error.general && <div className={styles.generalError}>{error.general}</div>}

            <button className={styles.btnCalc} onClick={validateAndContinue}>{t.byAppliance.btn} ➜</button>

        </div>
    );
}

export default ByAppliance;
