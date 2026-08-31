"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeRootCause = analyzeRootCause;
function analyzeRootCause(title, description, category) {
    const text = `${title} ${description}`.toLowerCase();
    let rootCause = 'Lack of automated monitoring and scheduled maintenance infrastructure.';
    let factors = ['Manual monitoring dependence', 'Lack of real-time alerts', 'Delayed maintenance response'];
    let impacts = ['Inconvenience to local residents', 'Resource waste and increased cost'];
    let intervention = 'Deploy IoT sensors with real-time alert system and automated controller.';
    let technologies = ['IoT Sensors', 'Cloud Analytics', 'Mobile App Alerts'];
    let feasibilityScore = 85;
    let impactScore = 88;
    if (category === 'Water Management' || text.includes('water') || text.includes('tank')) {
        rootCause = 'Manual overhead tank pump management and absence of water level sensing.';
        factors = ['Unscheduled manual pump operation', 'No water level visibility', 'Inadequate storage maintenance'];
        impacts = ['Frequent water scarcity for 2,500+ citizens', 'Unnecessary electricity consumption from dry pumps'];
        intervention = 'Automated IoT pump controller with ultrasonic level sensors and mobile app telemetry.';
        technologies = ['IoT', 'ESP32', 'Ultrasonic Sensor', 'Cloud Dashboard', 'Mobile App'];
        feasibilityScore = 89;
        impactScore = 92;
    }
    else if (category === 'Public Safety' || text.includes('light') || text.includes('school')) {
        rootCause = 'Non-functional street light infrastructure due to lack of fault detection.';
        factors = ['Delayed civic repair reporting', 'No centralized lighting control', 'Vandalism/weather damage'];
        impacts = ['Unsafe environment for students after dark', 'Increased risk of accidents and petty crime'];
        intervention = 'Smart solar LED lights equipped with automated fault detection and grid sync.';
        technologies = ['Solar Panels', 'Smart Lighting', 'IoT Fault Detection', 'Municipal API'];
        feasibilityScore = 94;
        impactScore = 90;
    }
    else if (category === 'Waste Management' || text.includes('waste') || text.includes('garbage')) {
        rootCause = 'Absence of source waste segregation and bin fill-level monitoring.';
        factors = ['Lack of community segregation awareness', 'Irregular waste pickup schedules', 'Unmonitored public bins'];
        impacts = ['Health hazards for sanitation workers', 'Excessive landfill accumulation'];
        intervention = 'Smart bin fill monitoring network with QR-coded citizen incentive app.';
        technologies = ['Smart Bins', 'RFID Tags', 'Mobile App', 'Route Optimization'];
        feasibilityScore = 82;
        impactScore = 86;
    }
    else if (category === 'Agriculture' || text.includes('crop') || text.includes('farm')) {
        rootCause = 'Reliance on visual crop inspection leading to delayed disease detection.';
        factors = ['Lack of accessible agricultural expert advice', 'Delayed identification of pest attacks', 'Unpredictable weather'];
        impacts = ['Up to 40% crop yield loss for smallholder farmers', 'Overuse of chemical pesticides'];
        intervention = 'AI-powered computer vision mobile app for instant leaf disease diagnosis.';
        technologies = ['Computer Vision', 'Mobile ML', 'Drones', 'Agronomy Knowledge Graph'];
        feasibilityScore = 79;
        impactScore = 94;
    }
    else if (category === 'Healthcare' || text.includes('health') || text.includes('hospital')) {
        rootCause = 'Geographic isolation and inadequate primary healthcare access points.';
        factors = ['High distance to sub-district hospitals', 'Shortage of resident specialist doctors', 'High travel expense'];
        impacts = ['Delayed treatment of critical illnesses', 'Financial strain on rural families'];
        intervention = 'Kiosk-based telemedicine station with basic diagnostic telemetry and AI triage.';
        technologies = ['Telemedicine API', 'AI Triage', 'Remote Diagnostics', 'EHR System'];
        feasibilityScore = 84;
        impactScore = 96;
    }
    return {
        observedProblem: title,
        contributingFactors: factors,
        primaryRootCause: rootCause,
        impacts,
        suggestedIntervention: intervention,
        suggestedTechnologies: technologies,
        feasibilityScore,
        impactScore,
    };
}
