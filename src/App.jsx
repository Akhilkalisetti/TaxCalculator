import React, { useState } from "react";
import TaxForm from "./components/TaxForm.jsx";
import TaxResult from "./components/TaxResult.jsx";
import './index.css'

function App() {
  const [taxData, setTaxData] = useState(null);

  return (
    <div>
      <h1>Tax Calculator</h1>
      <TaxForm onCalculate={setTaxData} />
      {taxData && <TaxResult data={taxData} />}
    </div>
  );
}

export default App;
