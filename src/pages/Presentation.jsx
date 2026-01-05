import { useContext } from "react";
import { SolarContext } from "../context/SolarContext";
import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import styles from "./Presentation.module.css"; 

function Presentation() {
    const { t } = useContext(SolarContext);
    const navigate = useNavigate();

    return (
        <div className={styles.presentationContainer}>
            <SEO 
                title={t.landing.meta?.title || "Solar Calculator Pro"} 
                description={t.landing.meta?.description || "Professional solar calculator"}
                canonicalUrl="/"
            />
            
            <div className={styles.heroContent}>
                <h1>{t.landing.hero.title}</h1>
            </div>
                
            <div className={styles.glowEffect}></div>

            <button className={styles.ctaBtn} onClick={() => navigate('/config')}>
                        {t.landing.hero.cta} ➜
            </button>

            <section className={styles.features}>
                <h2>{t.landing.features.title}</h2>
                <div className={styles.cardsContainer}>
                    <div className={styles.card}>
                        <h3>{t.landing.features.card1Title}</h3>
                        <p>{t.landing.features.card1Desc}</p>
                    </div>
                    <div className={styles.card}>
                        <h3>{t.landing.features.card2Title}</h3>
                        <p>{t.landing.features.card2Desc}</p>
                    </div>
                </div>
            </section>

            <section className={styles.steps}>
                <h2>{t.landing.steps.title}</h2>
                <div className={styles.stepsGrid}>
                    <div className={styles.step}>
                        <span className={styles.stepNum}>1</span>
                        <p>{t.landing.steps.step1}</p>
                    </div>
                    <div className={styles.step}>
                        <span className={styles.stepNum}>2</span>
                        <p>{t.landing.steps.step2}</p>
                    </div>
                    <div className={styles.step}>
                        <span className={styles.stepNum}>3</span>
                        <p>{t.landing.steps.step3}</p>
                    </div>
                </div>
            </section>  
        </div>
    );
}

export default Presentation;