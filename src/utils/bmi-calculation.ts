interface BMICategory {
  category: string;
  healthRisk: string;
}

interface BMIResult {
  bmi: number;
  category: string;
  healthRisk: string;
}

/**
 * Calculate BMI (Body Mass Index)
 * @param weightInKg - Weight in kilograms
 * @param heightInCm - Height in centimeters
 * @returns BMIResult object containing BMI value, category, and health risk
 * @throws Error if inputs are invalid
 */
function calculateBMI(weightInKg: number, heightInCm: number): BMIResult {
  // Validate inputs
  if (weightInKg <= 0) {
    throw new Error('Weight must be greater than 0');
  }
  
  if (heightInCm <= 0) {
    throw new Error('Height must be greater than 0');
  }
  
  if (heightInCm > 300) {
    throw new Error('Height in centimeters seems unrealistic. Please check your input.');
  }
  
  if (weightInKg > 500) {
    throw new Error('Weight in kilograms seems unrealistic. Please check your input.');
  }
  
  // Convert height from cm to meters
  const heightInMeters = heightInCm / 100;
  
  // Calculate BMI: weight (kg) / height (m)²
  const bmi = weightInKg / (heightInMeters * heightInMeters);
  
  // Round to 1 decimal place
  const roundedBMI = Math.round(bmi * 10) / 10;
  
  // Get category based on BMI
  const category = getBMICategory(roundedBMI);
  
  return {
    bmi: roundedBMI,
    category: category.category,
    healthRisk: category.healthRisk
  };
}

/**
 * Determine BMI category based on WHO standards
 */
function getBMICategory(bmi: number): BMICategory {
  if (bmi < 16) {
    return { category: 'Severely underweight', healthRisk: 'High risk of nutritional deficiency diseases' };
  } else if (bmi < 18.5) {
    return { category: 'Underweight', healthRisk: 'Moderate risk of nutritional deficiency' };
  } else if (bmi < 25) {
    return { category: 'Normal weight', healthRisk: 'Low risk' };
  } else if (bmi < 30) {
    return { category: 'Overweight', healthRisk: 'Moderate risk of cardiovascular diseases' };
  } else if (bmi < 35) {
    return { category: 'Obese Class I', healthRisk: 'High risk of cardiovascular diseases' };
  } else if (bmi < 40) {
    return { category: 'Obese Class II', healthRisk: 'Very high risk of cardiovascular diseases' };
  } else {
    return { category: 'Obese Class III', healthRisk: 'Extremely high risk of cardiovascular diseases' };
  }
}

/**
 * Alternative version that accepts height in meters directly
 */
function calculateBMIFromMeters(weightInKg: number, heightInMeters: number): BMIResult {
  if (heightInMeters <= 0) {
    throw new Error('Height must be greater than 0');
  }
  
  if (heightInMeters > 3) {
    throw new Error('Height in meters seems unrealistic. Please check your input.');
  }
  
  const bmi = weightInKg / (heightInMeters * heightInMeters);
  const roundedBMI = Math.round(bmi * 10) / 10;
  const category = getBMICategory(roundedBMI);
  
  return {
    bmi: roundedBMI,
    category: category.category,
    healthRisk: category.healthRisk
  };
}

export { calculateBMI, calculateBMIFromMeters, getBMICategory };
export type { BMICategory, BMIResult };
