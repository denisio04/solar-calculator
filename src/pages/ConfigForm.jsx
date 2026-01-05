import { useState, useContext, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { SolarContext } from "../context/SolarContext";
import styles from './ConfigForm.module.css';

function ConfigForm() {
    
    const { systemConfig, setSystemConfig, t } = useContext(SolarContext);

    const navigate = useNavigate();
    
    const [errors, setErrors] = useState({});
    
    const inputRefs = useRef({});
    const fieldOrder = ['hsp', 'voltage', 'capacity', 'panelPower', 'autonomy'];

    const handleConfigChange = (e) => {
        const { name, value } = e.target;

        if (value < 0) return;
        
        setSystemConfig(prev => ({
            ...prev,
            [name]: value
        }));

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: "" }));
        }
    };

    const handleKeyDown = (e, currentName) => {
        if (e.key === '-' || e.key === 'e') {
            e.preventDefault();
            return;
        }

        if (e.key === 'Enter') {
            e.preventDefault(); 

            const currentIndex = fieldOrder.indexOf(currentName);
            
            if (currentIndex < fieldOrder.length - 1) {
                const nextFieldName = fieldOrder[currentIndex + 1];
                if (inputRefs.current[nextFieldName]) {
                    inputRefs.current[nextFieldName].focus();
                }
            } else {
                validateAndSubmit();
            }
        }
    };

    const validateAndSubmit = (e) => {
        if(e) e.preventDefault();

        const newErrors = {};

        if (!systemConfig.hsp || systemConfig.hsp === "") {
            newErrors.hsp = t.systemConfig.errors.hspRequired;
        } else if (parseFloat(systemConfig.hsp) > 12) {
            newErrors.hsp = t.systemConfig.errors.hspLimit;
        }

        if (!systemConfig.voltage || systemConfig.voltage === "") {
            newErrors.voltage = t.systemConfig.errors.voltageRequired;
        }

        if (!systemConfig.capacity || systemConfig.capacity === "") {
            newErrors.capacity = t.systemConfig.errors.capacityRequired;
        }

        if (!systemConfig.panelPower || systemConfig.panelPower === "") {
            newErrors.panelPower = t.systemConfig.errors.panelPowerRequired;
        }

        if (!systemConfig.autonomy || systemConfig.autonomy === "") {
            newErrors.autonomy = t.systemConfig.errors.autonomyRequired;
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
        
            const firstErrorField = fieldOrder.find(field => newErrors[field]);
            
            if (firstErrorField && inputRefs.current[firstErrorField]) {
                inputRefs.current[firstErrorField].focus();
            }
            return;
        } 

        navigate('/options');
    };

    return (
        <div className={styles.systemConfig}>
            
            <h3>{t.systemConfig.title}</h3>

            <div className={styles.form}>
                
                <div className={styles.inputGroup}>
                    <label>{t.systemConfig.hsp}: </label>
                    <div className={styles.inputWrapper}>
                        <input 
                            name="hsp" 
                            type="number" 
                            min="0"
                            placeholder={t.systemConfig.placeholder.hsp}
                            value={systemConfig.hsp} 
                            onChange={handleConfigChange}
                            onKeyDown={(e) => handleKeyDown(e, 'hsp')}
                            ref={el => inputRefs.current['hsp'] = el}
                            className={errors.hsp ? styles.inputError : ''}
                        />
                        {errors.hsp && <span className={styles.errorMsg}>{errors.hsp}</span>}
                    </div>
                </div>
                    
                <div className={styles.inputGroup}>
                    <label>{t.systemConfig.voltage}: </label>
                    <div className={styles.inputWrapper}>
                        <input 
                            name="voltage" 
                            type="number" 
                            min="0"
                            placeholder={t.systemConfig.placeholder.voltage} 
                            value={systemConfig.voltage} 
                            onChange={handleConfigChange}
                            onKeyDown={(e) => handleKeyDown(e, 'voltage')}
                            ref={el => inputRefs.current['voltage'] = el}
                            className={errors.voltage ? styles.inputError : ''}
                        />
                        {errors.voltage && <span className={styles.errorMsg}>{errors.voltage}</span>}
                    </div>
                </div>

                <div className={styles.inputGroup}>
                    <label>{t.systemConfig.batteryCapacity}: </label>
                    <div className={styles.inputWrapper}>
                        <input 
                            name="capacity" 
                            type="number" 
                            min="0"
                            placeholder={t.systemConfig.placeholder.capacity} 
                            value={systemConfig.capacity} 
                            onChange={handleConfigChange}
                            onKeyDown={(e) => handleKeyDown(e, 'capacity')}
                            ref={el => inputRefs.current['capacity'] = el}
                            className={errors.capacity ? styles.inputError : ''}
                        />
                        {errors.capacity && <span className={styles.errorMsg}>{errors.capacity}</span>}
                    </div>
                </div>

                <div className={styles.inputGroup}>
                    <label>{t.systemConfig.panelPower}: </label>
                    <div className={styles.inputWrapper}>
                        <input 
                            name="panelPower" 
                            type="number" 
                            min="0"
                            placeholder={t.systemConfig.placeholder.panelPower}
                            value={systemConfig.panelPower} 
                            onChange={handleConfigChange}
                            onKeyDown={(e) => handleKeyDown(e, 'panelPower')}
                            ref={el => inputRefs.current['panelPower'] = el}
                            className={errors.panelPower ? styles.inputError : ''}
                        />
                        {errors.panelPower && <span className={styles.errorMsg}>{errors.panelPower}</span>}
                    </div>
                </div>
                
                <div className={styles.inputGroup}>
                    <label>{t.systemConfig.autonomyHours}: </label>
                    <div className={styles.inputWrapper}>
                        <input 
                            name="autonomy" 
                            type="number" 
                            min="0"
                            placeholder={t.systemConfig.placeholder.autonomy} 
                            value={systemConfig.autonomy} 
                            onChange={handleConfigChange}
                            onKeyDown={(e) => handleKeyDown(e, 'autonomy')}
                            ref={el => inputRefs.current['autonomy'] = el}
                            className={errors.autonomy ? styles.inputError : ''}
                        />
                        {errors.autonomy && <span className={styles.errorMsg}>{errors.autonomy}</span>}
                    </div>
                </div>
                
            </div>

            <button className={styles.btnNext} onClick={validateAndSubmit}>
                {t.systemConfig.btn || "Next"} ➜
            </button>
        </div>
    );
}

export default ConfigForm;