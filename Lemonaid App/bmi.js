document.getElementById('calculate-btn').addEventListener('click', 
    function() {
    const weight = parseFloat(document.getElementById('weight').value);
    const heightCm = parseFloat(document.getElementById('height').value);
    
    if (!weight || !heightCm) {
        alert("Please enter valid clinical measurements.");
        return;
    }

    // Convert height to meters
    const heightM = heightCm / 100;
    const bmi = (weight / (heightM * heightM)).toFixed(1);

    displayResults(bmi);
});

function displayResults(bmi) {
    const container = document.getElementById('result-container');
    const scoreDisplay = document.getElementById('bmi-score');
    const categoryDisplay = document.getElementById('bmi-category');
    const adviceDisplay = document.getElementById('doctor-advice');

    container.classList.remove('hidden');
    scoreDisplay.innerText = bmi;

    let category = "";
    let advice = "";

    if (bmi < 18.5) {
        category = "Underweight";
        advice = "Focus on nutrient-dense, high-calorie foods. Incorporate healthy fats (avocados, nuts) and lean proteins. Consider strength training to build muscle mass safely. And also, you might wanna Consult a Dietician to rule out nutritional deficiencies.";
    } else if (bmi < 24.9) {
        category = "Normal Weight";
        advice = "Excellent. Maintain your current balance of physical activity (150 mins/week), walk at least 10,000 steps daily and a varied diet. Continue regular health screenings to monitor internal biomarkers and to also eliminate other underlying Health conditions";
    } else if (bmi < 29.9) {
        category = "Overweight";
        advice = "Prioritize a slight caloric deficit by reducing processed sugars. Increase fiber intake to improve satiety. Aim for 30 minutes of moderate-intensity cardio most days of the week to improve metabolic health.";
    } else {
        category = "Obesity";
        advice = "Medical Consultation Recommended. Focus on sustainable lifestyle changes rather than restrictive dieting. Prioritize low-impact aerobic exercise (swimming, walking) and consult a healthcare provider regarding metabolic health markers (blood pressure, glucose).";
    }

    categoryDisplay.innerText = category;
    adviceDisplay.innerText = advice;
}


https://lemonaid-bmi.netlify.app/