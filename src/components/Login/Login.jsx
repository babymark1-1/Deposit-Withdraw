import React, { useEffect, useState } from "react";
import { FaEyeSlash, FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Login() {
  let count = 0;

  const uniqueId = () => {
    return (count += 1);
  };

  const navigate = useNavigate();
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (email === "" || password === "") {
      setErrorMessage("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    } else if (!email.includes("@") || !email.includes(".")) {
      setErrorMessage("รูปแบบอีเมลไม่ถูกต้อง");
      return;
    }

    const newUser = {
      id: uniqueId(),
      email: email,
      password: password,
    };

    localStorage.setItem("currentUser", JSON.stringify(newUser));
    navigate("/deposit");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#E7E7E7]">
      <div className="w-full max-w-md mx-4 px-8 py-12 md:px-20 md:py-24 rounded-lg shadow-xl bg-white">
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full py-2 border-b-2 border-gray-300 outline-none bg-transparent transition-colors peer focus:border-transparent"
            />
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF2D55] transition-all duration-500 ease-out peer-focus:w-full"></div>
          </div>
          <div className="relative w-full">
            <input
              type={isShowPassword ? "text" : "password"}
              placeholder="Password *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full py-2 border-b-2 border-gray-300 outline-none bg-transparent transition-colors peer focus:border-transparent"
            />
            <button
              type="button"
              onClick={() => setIsShowPassword(!isShowPassword)}
              className="absolute right-0 top-1/2 transition -translate-y-1/2"
            >
              {isShowPassword ? (
                <FaEye className="w-5 h-5" />
              ) : (
                <FaEyeSlash className="w-5 h-5" />
              )}
            </button>

            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF2D55] transition-all duration-500 ease-out peer-focus:w-full"></div>
          </div>
          <div className="text-red-600 text-sm text-center font-md animate-pulse">
            {errorMessage}
          </div>
          <button
            type="submit"
            className="relative px-4 py-3 bg-white border-2 border-black text-black font-semibold rounded-lg overflow-hidden group cursor-pointer"
          >
            <span className="absolute inset-0 bg-[#FF2D55] translate-x-full group-hover:translate-x-0 transition-transform duration-400 z-0"></span>
            <span className="relative z-10 group-hover:text-white transition-colors duration-400">
              Login
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
