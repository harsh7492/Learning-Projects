import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
// import './App.css'
import { Routes, Route, Link } from "react-router";
import DisplayData from "./displayData";
import AddNewData from "./AddNewData";
import Edit from "./UpdateNewData";

function App() {
  return (
    <>
      <div className="container text-center">
        <Link to="/" className="btn btn-primary me-4">
          Display Data
        </Link>
        <Link to="/add" className="btn btn-secondary">
          Add New Data
        </Link>
      </div>
      <Routes>
        <Route path="/" element={<DisplayData />}></Route>
        <Route path="/add" element={<AddNewData />}></Route>
        <Route path="/edit/:id" element={<Edit/>}></Route>
      </Routes>
      {/* for dynamic id */}
    </>
  );
}

export default App;
