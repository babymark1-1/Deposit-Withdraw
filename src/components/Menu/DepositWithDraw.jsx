import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deposit, withdraw } from "../../store/Reducer";
import { FaBars } from "react-icons/fa";

function DepositWithDraw() {
  const [amount, setAmount] = useState("");
  const [isConfirm, setIsConfirm] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [transactionType, setTransactionType] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();

  const bankData = useSelector((state) => state.banks.balance);
  const balance = bankData;

  const handleClick = (type) => {
    if (!amount) return setErrorMessage("กรุณาใส่จำนวนเงิน");

    if (type === "Withdraw" && amount > balance)
      return setErrorMessage("ยอดเงินไม่เพียงพอต่อการถอน");

    setErrorMessage("");
    setTransactionType(type);
    setIsConfirm(true);
  };
  const handleConfirm = () => {
    const currentUserEmail = localStorage.getItem("currentUser");

    let userEmail = "";
    if (currentUserEmail) {
      const emailObj = JSON.parse(currentUserEmail);
      userEmail = emailObj.email;
    }

    if (transactionType === "Deposit") {
      dispatch(deposit({ amount, email: userEmail }));
    } else {
      dispatch(withdraw({ amount, email: userEmail }));
    }

    setIsConfirm(false);
    setAmount("");
  };

  return (
    <div className="flex h-screen bg-[#F3F4F6] relative overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="absolute bottom-30 left-4 z-50 p-2 rounded-md bg-white shadow-md lg:hidden hover:bg-gray-100"
      >
        <FaBars />
      </button>
      <aside
        className={`flex flex-col bg-[#ffffff] w-72 items-center p-4 gap-12 border-r border-gray-200 transition-transform duration-300 ease-in-out
          fixed top-16 bottom-0 left-0 ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:flex`}
      >
        <div className="relative w-full rounded-2xl text-center py-2 mt-2 mb-2 mx-auto shadow-lg bg-[#FF2D55] text-white transition-all duration-400 hover:scale-105 ">
          <Link to="/deposit">
            <p>Deposit/Withdraw</p>
          </Link>
        </div>
        <div className="relative w-full rounded-2xl text-center py-2 mt-2 mb-2 mx-auto shadow-lg bg-gray-800 text-[#FF2D55] hover:bg-[#FF2D55] hover:text-white hover:rounded-xl transition-all duration-300 ease-linear">
          <Link to="/transaction">
            <p>Transaction</p>
          </Link>
        </div>
      </aside>
      <main className="flex-1 flex justify-center items-center min-h-screen">
        <div className="mx-4 w-full h-1/2 md:flex items-center justify-center bg-white rounded-xl md:w-1/2 md:h-1/2 shadow-xl">
          <div className="flex flex-col gap-10 items-center justify-center pt-10">
            <p>จำนวนเงินคงเหลือ {balance.toLocaleString()} บาท</p>
            <div className="flex flex-col gap-4">
              <label>จำนวนเงิน *</label>
              <input
                type="number"
                placeholder="กรอกจำนวนเงิน"
                max="100000"
                min="0"
                value={amount}
                onChange={(e) => {
                  const value = e.target.value;

                  if (value === "") {
                    setAmount("");
                    return;
                  }

                  const num = Number(value);

                  if (num >= 0 && num <= 100000) {
                    setAmount(value);
                  }
                }}
                className="w-72 h-12 md:w-64 md:h-10 text-center rounded-lg border-2 border-gray-400 focus:outline-none focus:border-black transition-colors"
              ></input>
              <div className="flex flex-col lg:flex-row items-center justify-center gap-6">
                <button
                  onClick={() => handleClick("Deposit")}
                  className="w-full h-10 md:w-full lg:h-10 rounded-lg text-white text-base font-bold bg-green-600 hover:bg-green-900 transition-all duration-300 active:scale-95 cursor-pointer"
                >
                  ฝาก
                </button>
                <button
                  onClick={() => handleClick("Withdraw")}
                  className="w-full h-10 md:w-full md:h-10 rounded-lg text-white text-base font-bold bg-red-600 hover:bg-red-900 transition-transform duration-150 active:scale-95 cursor-pointer"
                >
                  ถอน
                </button>
              </div>
              <div className="text-red-600 text-md text-center font-md animate-pulse">
                {errorMessage}
              </div>
            </div>
          </div>
        </div>
      </main>
      {isConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity">
          <div className="flex flex-col items-center justify-center bg-white p-8 rounded-2xl shadow-2xl w-96 transform transition-all scale-100">
            <h1 className="font-bold mb-4">
              ยืนยันการ{transactionType === "Deposit" ? "ฝาก" : "ถอน"}
            </h1>
            <p className="text-sm mb-2">
              จำนวนเงิน {Number(amount).toLocaleString()} บาท
            </p>
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={handleConfirm}
                className="px-10 py-2 bg-green-500 rounded-xl text-white hover:bg-green-900 transition-all duration-300"
              >
                ยืนยัน
              </button>
              <button
                onClick={() => setIsConfirm(false)}
                className="px-10 py-2 bg-red-500 rounded-xl text-white hover:bg-red-900 transition-all duration-300"
              >
                ยกเลิก
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DepositWithDraw;
