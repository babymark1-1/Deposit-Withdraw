import { useState } from "react";
import { BrowserRouter as Router,Routes,Route,Outlet} from "react-router-dom";
import { Provider } from "react-redux";
import "./App.css";
import Login from "./components/Login/Login";
import DepositWithDraw from "./components/Menu/DepositWithDraw";
import Header from "./components/Header/Header";
import Transaction from "./components/Menu/Transaction";
import store from "./store/Store"

function MainLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route element={<MainLayout />}>
            <Route path="/deposit" element={<DepositWithDraw />} />
            <Route path="/transaction" element={<Transaction />} />
          </Route>
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
