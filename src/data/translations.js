export const translations = {
    es: {
        common: {
            back: "Atrás",
        },
        landing: {
            hero: {
                title: "Sistema de Calculadora de Energía Solar",
                cta: "Comenzar",
            },
            features: {
                title: "Dos Formas de Calcular",
                card1Title: "Por Factura Mensual",
                card1Desc: "Perfecto para estimaciones rápidas basadas en tu historial de consumo mensual.",
                card2Title: "Por Equipo",
                card2Desc: "El método más preciso. Lista tus dispositivos para dimensionar tu inversor y baterías con precisión."
            },
            steps: {
                title: "Cómo Funciona",
                step1: "Ingresa tu configuración del sistema.",
                step2: "Selecciona tu método de cálculo.",
                step3: "Obtén un informe completo: Paneles, Baterías e Inversor."
            },
            footer: "Desarrollado por Denis Rodriguez - 2025",
            meta: {
                title: "Calculadora Solar Pro - Dimensiona tu Sistema Fotovoltaico",
                description: "Calculadora profesional de energía solar. Dimensiona tu sistema con precisión."
            }   
        },
        systemConfig: {
            title: "Configuración del Sistema",
            hsp: "HSP (Horas de Sol Pico)",
            hspHelper: "Promedio diario de horas de sol máximo",
            voltage: "Voltaje del Sistema (V)",
            batteryCapacity: "Capacidad de Batería (Ah)",
            panelPower: "Potencia del Panel (W)",
            autonomyHours: "Horas de Autonomía",
            autonomyHelper: "Horas que el sistema funcionará sin sol",
            btn: "Continuar",
            errors: {
                hspRequired: "HSP es requerido",
                voltageRequired: "Voltaje es requerido",
                capacityRequired: "Capacidad es requerida",
                panelPowerRequired: "Potencia del panel es requerida",
                autonomyRequired: "Horas de autonomía son requeridas",
                fillAll: "Por favor completa todos los campos",
            },
            placeholder: {
                hsp: "Ej: 5",
                voltage: "Ej: 12, 24, 48",
                capacity: "Ej: 100",
                panelPower: "Ej: 400",
                autonomy: "Ej: 24",
            },
        },
        options: {
            title: "Método de cálculo",
            byBill: "Por Factura Eléctrica",
            byAppliance: "Por Equipo",
            byBillDesc: "Introduce tu consumo actual de energía",
            byApplianceDesc: "Lista los equipos que utilizarás",
        },
        byBill: {
            title: "Consumo por Factura",
            billQuantity: "¿Cuántas facturas tienes?",
            billValue: "Valor de la Factura (kWh)",
            addBtn: "Agregar",
            btn: "Calcular",
            listHeader: {
                number: "N°",
                consumption: "Consumo",
                action: "Eliminar",
            },
            errors: {
                billLimit: "Solo puedes insertar 12 facturas",
                billLimitReached: "Has alcanzado el número de facturas",
                quantityRequired: "La cantidad de facturas es requerida",
                valueRequired: "El valor de la factura es requerido",
                fillAll: "Por favor completa todos los campos",
                addAtLeastOne: "Debes agregar al menos una factura",
                noEnoughBills: "No hay suficientes facturas para calcular",
            },
            placeholder: {
                quantity: "Ej: 3",
                billValue: "Ej: 250",
            },
            emptyList: "Lista Vacía"
        },
        byAppliance: {
            title: "Consumo por Equipos",
            applianceName: "Equipo",
            watts: "Potencia (W)",
            hours: "Horas de Uso",
            addBtn: "Agregar",
            btn: "Calcular",
            listHeader: {
                item: "Equipo",
                consumption: "Potencia",
                hours: "Horas",
                action: "Eliminar",
            },
            errors: {
                nameRequired: "El nombre es requerido",
                wattsRequired: "La potencia es requerida",
                wattsGreater0: "La potencia debe ser mayor a 0",
                hoursRequired: "Las horas de uso son requeridas",
                hoursBetween: "Las horas deben estar entre 1 y 24",
                fillAll: "Por favor completa todos los campos",
                addAtLeastOne: "Debes agregar al menos un equipo",
            },
            placeholder: {
                applianceName: "Ej: Nevera",
                consumption: "Ej: 150",
                hours: "Ej: 8",
            },
            emptyList: "Lista Vacía"
        },
        results: {
            noData: "No hay datos para mostrar",
            reconfigure: "Por favor regresa y configura el sistema.",
            title: "Resultados del Cálculo",
            dailyConsumption: "Consumo Diario",
            recommended: "Sistema Recomendado",
            panels: "Paneles Solares",
            batteries: "Baterías",
            inverter: "Inversor",
            units: "unidades",
            atLeast: "Al menos",
            clickSeeDetails: "Haz clic en un elemento para ver detalles",
            back: "Atrás",
            goToAppliance: "Método por Equipos",
            details: {
                panels: "Los paneles solares convierten la luz solar en electricidad. Necesitas suficientes paneles para generar la energía que consumes durante el día.",
                batteries: "Las baterías almacenan la energía generada por los paneles. Durante la noche, esta energía almacenada alimenta tu sistema.",
                inverter: "El inversor convierte la energía DC de las baterías en AC para alimentar tus electrodomésticos.",
                otherMethod: "Para ver el dimensionamiento detallado, por favor usa el método 'Por Equipos'.",
            },
            unit: {
                kWh: "kWh",
                panels: "paneles",
                Ah: "Ah",
            },
        },
    },
    en: {
        common: {
            back: "Back",
        },
        landing: {
            hero: {
                title: "Solar Energy Calculator System",
                cta: "Start",
            },
            features: {
                title: "Two Ways to Calculate",
                card1Title: "By Monthly Bill",
                card1Desc: "Perfect for quick estimates based on your monthly consumption history.",
                card2Title: "By Appliance Load",
                card2Desc: "The most accurate method. List your devices to size your inverter and batteries precisely."
            },
            steps: {
                title: "How it Works",
                step1: "Input your system configuration.",
                step2: "Select your calculation method.",
                step3: "Get a full report: Panels, Batteries, and Inverter."
            },
            footer: "Developed by Denis Rodriguez - 2025",
            meta: {
                title: "Solar Calculator Pro - Size Your Photovoltaic System",
                description: "Professional solar energy calculator. Size your system precisely."
            }   
        },
        systemConfig: {
            title: "System Configuration",
            hsp: "HSP (Peak Sun Hours)",
            hspHelper: "Average daily hours of peak sun",
            voltage: "System Voltage (V)",
            batteryCapacity: "Battery Capacity (Ah)",
            panelPower: "Panel Power (W)",
            autonomyHours: "Autonomy Hours",
            autonomyHelper: "Hours the system will run without sun",
            btn: "Continue",
            errors: {
                hspRequired: "HSP is required",
                hspLimit: "HSP must be less than or equal to 12",
                voltageRequired: "Voltage is required",
                capacityRequired: "Capacity is required",
                panelPowerRequired: "Panel power is required",
                autonomyRequired: "Autonomy hours are required",
                fillAll: "Please fill in all fields",
            },
            placeholder: {
                hsp: "Ex: 5",
                voltage: "Ex: 12, 24, 48",
                capacity: "Ex: 100",
                panelPower: "Ex: 400",
                autonomy: "Ex: 24",
            },
        },
        options: {
            title: "Select a calculation method",
            byBill: "By Electric Bill",
            byAppliance: "By Appliances",
            byBillDesc: "Enter your current energy consumption",
            byApplianceDesc: "List the appliances you will use",
        },
        byBill: {
            title: "Consumption by Bill",
            billQuantity: "How many bills do you have?",
            billValue: "Bill Value (kWh)",
            addBtn: "Add",
            btn: "Calculate",
            listHeader: {
                number: "N°",
                consumption: "Consumption",
                action: "Delete",
            },
            errors: {
                billLimit: "You can only insert 12 bills",
                billLimitReached: "You have reached the number of bills",
                quantityRequired: "Bill quantity is required",
                valueRequired: "Bill value is required",
                fillAll: "Please fill in all fields",
                addAtLeastOne: "You must add at least one bill",
                noEnoughBills: "Not enough bills to calculate",
            },
            placeholder: {
                quantity: "Ex: 3",
                billValue: "Ex: 250",
            },
            emptyList: "Empty List"
        },
        byAppliance: {
            title: "Consumption by Appliances",
            applianceName: "Appliance",
            watts: "Power (W)",
            hours: "Hours of Use",
            addBtn: "Add",
            btn: "Calculate",
            listHeader: {
                item: "Device",
                consumption: "Power",
                hours: "Hours",
                action: "Delete",
            },
            errors: {
                nameRequired: "Name is required",
                wattsRequired: "Power is required",
                wattsGreater0: "Power must be greater than 0",
                hoursRequired: "Hours of use is required",
                hoursBetween: "Hours must be between 1 and 24",
                fillAll: "Please fill in all fields",
                addAtLeastOne: "You must add at least one appliance",
            },
            placeholder: {
                applianceName: "Ex: Tv",
                consumption: "Ex: 150",
                hours: "Ex: 8",
            },
            emptyList: "Empty List"
        },
        results: {
            noData: "No data to display",
            reconfigure: "Please go back and configure the system.",
            title: "Calculation Results",
            dailyConsumption: "Daily Consumption",
            recommended: "Recommended System",
            panels: "Solar Panels",
            batteries: "Batteries",
            inverter: "Inverter",
            units: "units",
            atLeast: "At least",
            clickSeeDetails: "Click an item to see details",
            back: "Back",
            goToAppliance: "Appliance Method",
            details: {
                panels: "Solar panels convert sunlight into electricity. You need enough panels to generate the energy you consume during the day.",
                batteries: "Batteries store the energy generated by the panels. During the night, this stored energy powers your system.",
                inverter: "The inverter converts DC power from batteries to AC for your appliances.",
                otherMethod: "To see detailed sizing, please use the 'By Appliance' method.",
            },
            unit: {
                kWh: "kWh",
                panels: "panels",
                Ah: "Ah",
            },
        },
    }
};