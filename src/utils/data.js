
// src/mockData.js

export const months = ['May', 'June', 'July', 'Aug'];

export const chartData = [
  // Online, SKU A, Karnataka
  { month: 'May', channel: 'Online', product: 'SKU A', state: 'Karnataka', contactA: 3.6, contactB: 3.8 },
  { month: 'June', channel: 'Online', product: 'SKU A', state: 'Karnataka', contactA: 1.9, contactB: 2.0 },
  { month: 'July', channel: 'Online', product: 'SKU A', state: 'Karnataka', contactA: 5.0, contactB: 5.5 },
  { month: 'Aug', channel: 'Online', product: 'SKU A', state: 'Karnataka', contactA: 3.0, contactB: 3.2 },
  
  // Retail, SKU B, Tamil Nadu
  { month: 'May', channel: 'Retail', product: 'SKU B', state: 'Tamil Nadu', contactA: 4.2, contactB: 4.5 },
  { month: 'June', channel: 'Retail', product: 'SKU B', state: 'Tamil Nadu', contactA: 2.5, contactB: 2.8 },
  { month: 'July', channel: 'Retail', product: 'SKU B', state: 'Tamil Nadu', contactA: 5.8, contactB: 6.2 },
  { month: 'Aug', channel: 'Retail', product: 'SKU B', state: 'Tamil Nadu', contactA: 3.5, contactB: 3.9 },
];

export const tableRows = [
  { id: 1, scheme: 'Buy 2, Get 1 Free',  channel: 'Online', product: 'SKU A', state: 'Karnataka', spendL: 22.40, salesL: 4.50, mapeL: 17.90, confidenceL: 3.40 },
  { id: 2, scheme: 'Flat 20% Off', channel: 'Online', product: 'SKU A', state: 'Karnataka', spendL: 9.80,  salesL: 7.80, mapeL: 2.00,  confidenceL: 0.85 },
  { id: 3, scheme: 'Cashback ₹500',  channel: 'Retail', product: 'SKU B', state: 'Tamil Nadu', spendL: 15.60, salesL: 3.40, mapeL: 12.20, confidenceL: 2.65 },
  { id: 4, scheme: 'Bundle Offer 30% Off',  channel: 'Retail', product: 'SKU B', state: 'Tamil Nadu', spendL: 42.50, salesL: 5.50, mapeL: 37.00, confidenceL: 28.50 },
];

export const channels = ['Online', 'Retail'];
export const products = ['SKU A', 'SKU B'];
export const states = ['Karnataka', 'Tamil Nadu'];
