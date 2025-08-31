import { useState } from "react";

import { calculateInvestmentResults } from "./util/investment";

import Header from "./components/Header";
import Inputs from "./components/Inputs";
import Results from "./components/Results";

function App() {
  const [inputValues, setInputValues] = useState({
    initialInvestment: null,
    annualInvestment: null,
    expectedReturn: null,
    duration: null,
  });

  function handleInputChange({ id, value }) {
    setInputValues((prev) => ({
      ...prev,
      [id]: +value,
    }));
  }

  const results = calculateInvestmentResults(inputValues);
  const isInputValid = inputValues.duration >= 1;

  return (
    <>
      <Header />
      <Inputs inputValues={inputValues} onInputChange={handleInputChange} />
      {isInputValid ? (
        <Results results={results} />
      ) : (
        <p className="center">
          Please enter a <strong>duration</strong> greater than 0.
        </p>
      )}
    </>
  );
}

export default App;
