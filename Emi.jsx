import React,{useState} from 'react'

function Emi() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");
  const [emi, setEmi] = useState(null);

const Emi = () => {
    const P = parseFloat(principal);
    const R = parseFloat(rate) / 12 / 100;
    const N = parseFloat(time) * 12;

    if (!P || !R || !N) {
      setEmi("Enter valid values");
      return;
    }

    const emiValue =
      (P * R * Math.pow(1 + R, N)) /
      (Math.pow(1 + R, N) - 1);

    setEmi(emiValue.toFixed(2));
  };

  return (
    <div style={{textalign:"Centre",MarginTop:"50px"}}>
      <h2>EMI CALCULATOR</h2>

     < input
     type="number"
     placeholder="Loan amount"
     value={principal}
     onChange={(e)=>setPrincipal(e.target.value)}
    />
<input
type="number"
placeholder="interest %"
value={rate}
onChange={(e)=>setRate(e.target.value)}
/>

<input
type="number"
placeholder="Time(years)"
value={time}
onChange={(e)=>setTime(e.target.value)}/>
     
     <button onClick={Emi}>Calculate EMI</button>

<h3>
     {emi !== null &&
          (isNaN(emi) ? emi : `Monthly EMI: ₹${emi}`)}
          </h3>
    </div>
  )
}

export default Emi;
