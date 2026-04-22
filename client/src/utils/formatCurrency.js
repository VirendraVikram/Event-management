/**
 * Format a number as Indian Rupees
 * @param {number} amount
 * @returns {string} e.g. ₹1,200
 */
const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

export default formatCurrency;
