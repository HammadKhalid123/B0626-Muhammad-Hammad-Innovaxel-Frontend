export const getExpenses = () => {
  return JSON.parse(localStorage.getItem("expenses")) || [];
};

export const saveExpenses = (data) => {
  localStorage.setItem("expenses", JSON.stringify(data));
};