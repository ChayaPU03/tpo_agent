
export const formatLakh = (value) => `₹${value?.toFixed(2)}L`;

export const confidenceColor = (value) => {
  if (value >= 15) return '#d32f2f'; // high risk
  if (value >= 5)  return '#ed6c02'; // medium
  return '#2e7d32'; // low
};