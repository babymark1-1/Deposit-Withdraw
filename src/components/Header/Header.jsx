import React from "react";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  }
  return (
    <div className="header-container">
      <ul className="flex justify-between items-center p-6 border-b border-[#555555]">
        <li className="text-xl font-bold text-[#FF2D55]">Deposit-Withdraw</li>
        <li>
          <button onClick={handleLogout} className="text-white font-bold bg-[#FF2D55] hover:bg-[#921a30] hover:scale-105 px-10 py-1 transition-all duration-300 rounded-lg cursor-pointer">
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
}

export default Header;
