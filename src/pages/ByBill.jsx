import { useState, useContext } from "react";
import { SolarContext } from "../context/SolarContext";
import styles from "./ByBill.module.css"
import { useNavigate } from "react-router-dom";
import { useRef } from "react";

function Bill() {

    const navigate = useNavigate();
    const { t } = useContext(SolarContext);
    const [error, setError] = useState({});
    const inputRefs = useRef({});
    const { bills, setBills, billQuantity, setBillQuantity } = useContext(SolarContext);
    const [ billValue, setBillValue ] = useState("");

    const handleQuantityChange = (e) => {
        const val = e.target.value;
        if(val < 0) return;

        setBillQuantity(val);
        if(error.billQuantity) setError(prev => ({ ...prev, billQuantity: null }));

    };

    const handleValueChange = (e) => {
        const val = e.target.value;
        if (val < 0) return;

        setBillValue(val);
        if (error.billValue) setError(prev => ({ ...prev, billValue: null }));
    };

    const addBill = (e) => {
        if (e) e.preventDefault();

        
        if (!billQuantity) {
            setError({billQuantity: t.byBill.errors.quantityRequired});
            inputRefs.current['billQuantity'].focus();
            return;
        }
        if (!billValue) {
            setError({billValue: t.byBill.errors.valueRequired});
            inputRefs.current['billValue'].focus();
            return;
        }
        if (bills.length >= parseInt(billQuantity)) {
            setError({billQuantity: t.byBill.errors.billLimitReached});
            inputRefs.current['billQuantity'].focus();
            return;
        }
        if (parseInt(billQuantity) > 12) {
            setError({billQuantity: t.byBill.errors.billLimit});
            inputRefs.current['billQuantity'].focus();
            return;
        }

        const newBill = {
            id: Date.now(),
            billValue: parseFloat(billValue) * 1000 
        };

        setBills([...bills, newBill]);
        setBillValue("");
        inputRefs.current['billValue'].focus();
    }

    const handleKeyDown = (e, fieldName) => {
        if (e.key === '-' || e.key === 'e') e.preventDefault();

        if (e.key === 'Enter') {
            e.preventDefault();

            if (fieldName === 'billQuantity') {
                inputRefs.current['billValue'].focus();
            }else if (fieldName === 'billValue') {
                addBill();
            }
            
        }
    };

    const validateAndContinue = () => {
        
        if (bills.length < parseInt(billQuantity)) {
            setError({billValue: t.byBill.errors.noEnoughBills});
            inputRefs.current['billValue'].focus();
            return;
        }

        if (!billQuantity) {
            setError({billQuantity: t.byBill.errors.quantityRequired});
            inputRefs.current['billQuantity'].focus();
            return;
        }

        navigate('/results');
    }

    return(
        <div className={styles.bill}>
            <div className={styles.title}>
                <h3>{t.byBill.title}</h3>
            </div>
            
            <div className={styles.container}>

                <div className={styles.formContainer}>
                    <form onSubmit={addBill} className={styles.form}>

                        <div className={styles.inputGroup}>
                            <label>{t.byBill.billQuantity}: </label>
                            <div className={styles.inputWrapper}>
                                <input 
                                    name="billQuantity" 
                                    type="number" 
                                    min="1" max="12"
                                    placeholder="Ej: 6"
                                    value={billQuantity} 
                                    onChange={handleQuantityChange}
                                    onKeyDown={(e) => handleKeyDown(e, 'billQuantity')}
                                    ref={el => inputRefs.current['billQuantity'] = el}
                                    className={error.billQuantity ? styles.inputError : ''}
                                />
                                {error.billQuantity && <span className={styles.errorMsg}>{error.billQuantity}</span>}
                            </div>
                        </div>
                        
                        <div className={styles.inputGroup}>
                            <label>{t.byBill.billValue}: </label>
                            <div className={styles.inputWrapper}>
                                <input 
                                    name="billValue" 
                                    type="number" 
                                    min="0"
                                    placeholder="Ej: 350"
                                    value={billValue} 
                                    onChange={handleValueChange}
                                    onKeyDown={(e) => handleKeyDown(e, 'billValue')}
                                    ref={el => inputRefs.current['billValue'] = el}
                                    className={error.billValue ? styles.inputError : ''}
                                />
                                {error.billValue && <span className={styles.errorMsg}>{error.billValue}</span>}
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label></label>
                            <div className={styles.inputWrapper}>
                                
                            </div>
                        </div>

                        <button 
                            type="button" 
                            className={styles.btn} 
                            onClick={addBill}
                        >
                            {t.byBill.addBtn}
                        </button> 

                    </form>
                </div>

                <div className={styles.listContainer}>

                    <div className={styles.listHeader}>
                        <span className={styles.listID}>{t.byBill.listHeader.number}</span>
                        <span className={styles.listConsumption}>{t.byBill.listHeader.consumption}</span>
                        <span className={styles.listDelete}>{t.byBill.listHeader.action}</span>
                    </div>
                    
                    <div className={styles.listContent}>
                        {bills.map((bill, index) => (
                            <div className={styles.listRow} key={bill.id}>
                                <span className={styles.idBill}>{index + 1}</span>
                                <span className={styles.billValue}>{bill.billValue / 1000}</span>
                                <button className={styles.delBtn} onClick={() => {
                                    setBills(bills.filter(b => b.id !== bill.id));
                                }}>—</button>
                            </div>
                        ))}
                        {bills.length === 0 && <p style={{textAlign:'center', opacity:0.5, padding:'1rem'}}>{t.byBill.emptyList}</p>}
                    </div>

                </div>

            </div>

        <button className={styles.btnResults} onClick={validateAndContinue}>{t.byBill.btn} ➜</button>

        </div>
    );
}

export default Bill
