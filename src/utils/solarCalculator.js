export const calculateDailyConsumption = (appliances, bills) => {
    let dailyConsumption = 0;

    if (appliances.length === 0 && bills.length > 0) {
        const totalMonthly = bills.reduce((acc, curr) => acc + curr.billValue, 0);
        const monthlyAvg = totalMonthly / bills.length; 
        dailyConsumption = monthlyAvg / 30; 
    } 
    else if (appliances.length > 0) {
        dailyConsumption = appliances.reduce((total, item) => {
            return total + (item.watts * item.hours);
        }, 0);
    }

    return dailyConsumption;
};

export const calculateSolarSystem = (dailyConsumption, config, hasAppliances) => {
    if (!config.hsp || !dailyConsumption) return null;

    const hsp = parseFloat(config.hsp);
    const panelPower = parseFloat(config.panelPower);
    const voltage = parseFloat(config.voltage);
    const capacity = parseFloat(config.capacity);
    const autonomy = parseFloat(config.autonomy);

    const energyNeededWithLoss = dailyConsumption * 1.3; 
    const singlePanelProd = panelPower * hsp;
    const neededPanels = Math.ceil(energyNeededWithLoss / singlePanelProd);

    const depthOfDischarge = 0.5;
    const neededBatteriesRaw = ((dailyConsumption * autonomy) / (voltage * depthOfDischarge)) / capacity;
    const neededBatteries = Math.ceil(neededBatteriesRaw);

    let suggestedInverter = 0;
    
    if (!hasAppliances) {
        suggestedInverter = (dailyConsumption / 4) * 1.20; 
    } else {
        const totalInstantPower = hasAppliances.reduce((t, i) => t + i.watts, 0);
        suggestedInverter = totalInstantPower * 1.20;
    }

    return {
        dailyConsumption,
        neededPanels,
        neededBatteries,
        suggestedInverter
    };
};