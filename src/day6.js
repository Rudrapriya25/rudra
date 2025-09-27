import React, { useState } from "react";

function Day6() {
  const [total, setTotal] = useState("");
  const [passed, setPassed] = useState("");
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    const totalNum = parseInt(total);
    const passedNum = parseInt(passed);

    if (isNaN(totalNum) || isNaN(passedNum) || passedNum > totalNum) {
      alert("Please enter valid numbers (passed should be ≤ total)");
      return;
    }

    const failed = totalNum - passedNum;
    const passPercentage = (passedNum / totalNum) * 100;
    const failPercentage = (failed / totalNum) * 100;

    setResult({
      passed: passedNum,
      failed,
      passPercentage: passPercentage.toFixed(2),
      failPercentage: failPercentage.toFixed(2),
    });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Pass & Fail Percentage Calculator</h2>
      <input
        type="number"
        placeholder="Enter total students"
        value={total}
        onChange={(e) => setTotal(e.target.value)}
      />
      <br /><br />
      <input
        type="number"
        placeholder="Enter passed students"
        value={passed}
        onChange={(e) => setPassed(e.target.value)}
      />
      <br /><br />
      <button onClick={handleCalculate}>Calculate</button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <p>Pass: {result.passed} out of {total}</p>
          <p>Fail: {result.failed} out of {total}</p>
          <h3>Pass Percentage: {result.passPercentage}%</h3>
          <h3>Fail Percentage: {result.failPercentage}%</h3>
        </div>
      )}
    </div>
  );
}

export default Day6;