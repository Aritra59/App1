import React from "react";
import "./styles.css";
import Header from "./components/Header";
import Home from "./components/Home";
import PaymentInstructions from "./components/PaymentInstructions";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app-container">
      <div className="page-container">
        <Header />
        <main className="main-content">
          <Home />
          <div className="card card-payment">
            <PaymentInstructions />
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;
