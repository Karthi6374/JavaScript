import React,{useState} from "react";
function Calci() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
const Calci = () => {
  if (!weight||!height){
    alert("please enter both values")
    return;
  }
  console.log(weight, height);
  
    const bmiValue = (Number(weight) / (Number(height) * Number(height))).toFixed(2);
    console.log(bmiValue);
    
    setBmi(bmiValue);

    if(bmiValue<18.5){
      setCategory("underweight");
    }
    else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      setCategory("Normal weight");
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
}
  return (
    <div>
      <h2>BMI Calculator</h2>

      <input
        type="number"
        placeholder="Weight (kg)"
        onChange={(e) => setWeight(e.target.value)}
      />

      <input
        type="number"
        placeholder="Height (m)"
        onChange={(e) => setHeight(e.target.value)}
      />
      
      <button onClick={Calci}>Calculate</button>

      {bmi && (
        <>
          <p>BMI: {bmi}</p>
          <p>{category}</p>
        </>
      )}
    </div>
  );
}

export default Calci;


// emi calculator

// eb bill calculator