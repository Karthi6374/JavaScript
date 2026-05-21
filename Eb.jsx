import React,{useState} from "react"
function Eb() {
  const [units, setUnits] = useState("");
  const [bill, setBill] = useState(null);

const calculatebill = () => {
 const u = parseFloat(units);
    let amount = 0;

    if (isNaN(u) || u < 0) {
      alert("Please enter valid units");
      return;
    }

    if (u <= 100) {
      amount = 0;
    } 
    else if (u <= 200) {
      amount = (u - 100) * 2;
    } 
    else if (u <= 500) {
      amount = (100 * 2) + (u - 200) * 5;
    } 
    else {
      amount = (100 * 2) + (300 * 5) + (u - 500) * 8;
    }

    setBill(amount);
  };
  return (
    <div>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>EB Bill Calculator</h2>

      <input
        type="number"
        placeholder="Enter Units"
        value={units}
        onChange={(e) => setUnits(e.target.value)}
      />
      <br /><br />

      <button onClick={calculatebill}>Calculate Bill</button>

      {bill !== null && (
        <h3>Total Bill:  {bill}</h3>
      )}
    </div>
    </div>
  )
}


export default Eb;
