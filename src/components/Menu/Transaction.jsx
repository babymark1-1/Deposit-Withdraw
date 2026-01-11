import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { editTransaction, deleteTransaction } from "../../store/Reducer";
import { FaBars } from "react-icons/fa";

function Transaction() {
  const transaction = useSelector((state) => state.banks.transaction);
  const dispatch = useDispatch();

  const [modal, setModal] = useState(null);
  const [amount, setAmount] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleConfirmEdit = () => {
    if (!amount) return setErrorMessage("กรุณาใส่จำนวนเงิน");

    dispatch(
      editTransaction({
        id: modal.id,
        newAmount: amount,
      })
    );

    setModal(null);
    setAmount("");
    setErrorMessage("");
  };

  const handleConfirmDelete = () => {
    dispatch(
      deleteTransaction({
        id: modal.id,
      })
    );
    setModal(null);
    setAmount("");
    setErrorMessage("");
  };

  return (
    <div className="flex h-screen bg-[#F3F4F6] relative overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="absolute bottom-20 md:bottom-30 left-4 z-50 p-2 rounded-md bg-white shadow-md lg:hidden hover:bg-gray-100"
      >
        <FaBars />
      </button>
      <aside
        className={`flex flex-col bg-[#ffffff] w-72 items-center p-4 gap-12 border-r border-gray-200 transition-transform duration-300 ease-in-out
          fixed top-16 bottom-0 left-0 ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 lg:static lg:flex`}
      >
        <div className="relative w-full rounded-2xl text-center py-2 mt-2 mb-2 mx-auto shadow-lg bg-gray-800 text-[#FF2D55] hover:bg-[#FF2D55] hover:text-white hover:rounded-xl transition-all duration-300 ease-linear">
          <Link to="/deposit">
            <p>Deposit/Withdraw</p>
          </Link>
        </div>
        <div className="relative w-full rounded-2xl text-center py-2 mt-2 mb-2 mx-auto shadow-lg bg-[#FF2D55] text-white transition-all duration-400 hover:scale-105">
          <Link to="/transaction">
            <p>Transaction</p>
          </Link>
        </div>
      </aside>
      <main className="flex-1 py-2 px-3 lg:p-10 bg-[#F3F4F6] overflow-y-auto pt-20 lg:pt-10">
        <div className="max-w-3xl mx-auto text-center mb-4">
          <h2>ประวัติรายการฝากถอน</h2>
        </div>
        <div className="border border-black overflow-hidden">
          <table className="text-xs lg:text-sm w-full border-collapse bg-white">
            <thead>
              <tr className="border-b text-center">
                <th className="py-3 px-4 border-r border-black font-normal">
                  Datetime
                </th>
                <th className="py-3 px-4 border-r border-black font-normal">
                  Amount
                </th>
                <th className="py-3 px-4 border-r border-black font-normal">
                  Status
                </th>
                <th className="py-3 px-4 border-r border-black font-normal hidden lg:table-cell">Email</th>
                <th className="py-3 px-4 border-r border-black font-normal">Action</th>
              </tr>
            </thead>
            <tbody>
              {transaction.map((item, i) => (
                <tr key={item.id} className="border-b border-black text-center">
                  <td className="text-xs lg:font-normal p-2 border-r border-black text-gray-700">
                    {item.datetime}
                  </td>
                  <td className="p-2 border-r border-black text-gray-700">
                    {item.amount}
                  </td>
                  <td
                    className={`p-2 border-r border-black font-bold ${
                      item.status === "ฝาก" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {item.status}
                  </td>
                  <td className="p-2 border-r border-black text-gray-700 hidden lg:table-cell">
                    {item.email}
                  </td>
                  <td className="p-2">
                    {item.status === "ฝาก" ? (
                      <button
                        onClick={() => setModal(item)}
                        className="bg-green-500 text-white w-full md:w-1/2 py-1 rounded-md text-md hover:bg-green-800 transition-colors"
                      >
                        Edit
                      </button>
                    ) : (
                      <button
                        onClick={() => setModal(item)}
                        className="bg-red-500 text-white w-full md:w-1/2 py-1 rounded-md text-md hover:bg-red-800 transition-colors"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {modal &&
            (modal.status === "ฝาก" ? (
              <div className="fixed inset-0 z-50 flex items-center justify-center">
                <div className="px-4 py-2 lg:px-8 lg:py-4 bg-white w-full max-w-sm mx-4 lg:ml-40 lg:mb-87 lg:w-96 rounded-2xl shadow-2xl transform transition-all scale-100">
                  <h1 className="font-bold mb-4">แก้ไขจำนวนเงินการฝาก</h1>
                  <p className="text-sm mb-2">ของวันที่ {modal.datetime}</p>
                  <p className="text-sm mb-2">จากอีเมล {modal.email}</p>
                  <p className="text-md mb-2">จำนวนเงิน *</p>
                  <input
                    type="number"
                    placeholder="กรอกจำนวนเงิน"
                    max="1000000"
                    min="0"
                    value={amount}
                    onChange={(e) => {
                      const value = e.target.value;

                      if (value === "") {
                        setAmount("");
                        return;
                      }

                      const num = Number(value);

                      if (num >= 0 && num <= 1000000) {
                        setAmount(value);
                      }
                    }}
                    className="w-full lg:w-64 h-10 text-center rounded-lg border-2 border-gray-400 focus:outline-none focus:border-black transition-colors mb-4"
                  ></input>
                  <div className="flex gap-4">
                    <button
                      onClick={handleConfirmEdit}
                      className="w-1/2 h-8 bg-green-500 rounded-md text-white hover:bg-green-900 transition-all duration-300"
                    >
                      ยืนยัน
                    </button>
                    <button
                      onClick={() => {
                        setModal(null);
                        setErrorMessage("");
                      }}
                      className="w-1/2 h-8 bg-red-500 rounded-md text-white hover:bg-red-900 transition-all duration-300"
                    >
                      ยกเลิก
                    </button>
                  </div>
                  <div className="text-red-600 text-md text-center font-md animate-pulse">
                    {errorMessage}
                  </div>
                </div>
              </div>
            ) : (
              <div className="fixed inset-0 z-50 flex items-center justify-center">
                <div className="px-4 py-2 lg:px-8 lg:py-4 bg-white w-full max-w-sm mx-4 lg:ml-40 lg:mb-87 lg:w-96 rounded-2xl shadow-2xl transform transition-all scale-100">
                  <h1 className="font-bold mb-4">ยืนยันการลบ</h1>
                  <p className="text-sm mb-2">
                    จำนวนเงินถอน {modal.amount.toLocaleString()}
                  </p>
                  <p className="text-sm mb-2">ของวันที่ {modal.datetime}</p>
                  <p className="text-sm mb-2">จากอีเมล {modal.email}</p>
                  <div className="flex gap-4">
                    <button
                      onClick={handleConfirmDelete}
                      className="w-1/2 h-8 bg-green-500 rounded-md text-white hover:bg-green-900 transition-all duration-300"
                    >
                      ยืนยัน
                    </button>
                    <button
                      onClick={() => setModal(null)}
                      className="w-1/2 h-8 bg-red-500 rounded-md text-white hover:bg-red-900 transition-all duration-300"
                    >
                      ยกเลิก
                    </button>
                  </div>
                  <div className="text-red-600 text-md text-center font-md animate-pulse">
                    {errorMessage}
                  </div>
                </div>
              </div>
            ))}
        </div>
        <div>
          แสดง {transaction.length > 0 ? 1 : 0} ถึง {transaction.length} จาก{" "}
          {transaction.length} รายการ
        </div>
      </main>
    </div>
  );
}

export default Transaction;
