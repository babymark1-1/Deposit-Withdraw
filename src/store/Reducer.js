import { createSlice } from "@reduxjs/toolkit";

const saveBalance = localStorage.getItem("balance");
const saveTransaction = localStorage.getItem("transaction");

const initialState = {
  balance: saveBalance ? Number(saveBalance) : 10000,
  transaction: saveTransaction ? JSON.parse(saveTransaction) : [],
};

const bankSlice = createSlice({
  name: "bankAccount",
  initialState,
  reducers: {
    deposit: (state, action) => {
      const { amount, email } = action.payload;
      state.balance += Number(amount);
      state.transaction.unshift({
        id: Date.now(),
        datetime: new Date().toLocaleString(),
        amount: Number(amount).toLocaleString(),
        status: "ฝาก",
        email: email,
      });
      localStorage.setItem("balance", state.balance);
      localStorage.setItem("transaction", JSON.stringify(state.transaction));
    },
    withdraw: (state, action) => {
      const { amount, email } = action.payload;
      state.balance -= Number(amount);
      state.transaction.unshift({
        id: Date.now(),
        datetime: new Date().toLocaleString(),
        amount: Number(amount).toLocaleString(),
        status: "ถอน",
        email: email,
      });
      localStorage.setItem("balance", state.balance);
      localStorage.setItem("transaction", JSON.stringify(state.transaction));
    },
    editTransaction: (state, action) => {
      const { id, newAmount } = action.payload;
      const index = state.transaction.findIndex((item) => item.id === id);

      if (index !== -1) {
        const item = state.transaction[index];

        const Amount = Number(item.amount.toString().replace(/,/g, ""));
        const updateAmount = Number(newAmount);
        const diffAmount = updateAmount - Amount;

        state.balance += diffAmount;
        state.transaction[index].amount = updateAmount.toLocaleString();

        localStorage.setItem("balance", state.balance);
        localStorage.setItem("transaction", JSON.stringify(state.transaction));
      }
    },
    deleteTransaction: (state, action) => {
      const { id } = action.payload;
      const deleteItem = state.transaction.find((item) => item.id === id);

      if (deleteItem) {
        const Amount = Number(deleteItem.amount.toString().replace(/,/g, ""));
        state.balance += Amount;
      }

      state.transaction = state.transaction.filter((item) => item.id !== id);
      localStorage.setItem("balance", state.balance);
      localStorage.setItem("transaction", JSON.stringify(state.transaction));
    },
  },
});

export const { deposit, withdraw, editTransaction, deleteTransaction } = bankSlice.actions;
export default bankSlice.reducer;
