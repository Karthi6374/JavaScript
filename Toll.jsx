import React,{useState} from 'react'
function Toll(){
    const[vehicle,setVehicle]=useState("");
    const[toll,setToll]=useState(null);

const calculateToll = () => {
    switch(vehicle.toLowerCase()){
        case "car":
        setToll(100);
        console.log(100)
        break;

        case"bike":
        setToll(50);
        break;

        case"truck":
        setToll(200);
        break;

        default:
            setToll("invalid vechicle")
    }}

  return (
    <div>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Toll Tax Calculator </h2>

      <input
        type="text"
        placeholder="Enter vehicle"
        value={vehicle}
        onChange={(e) => setVehicle(e.target.value)}
      />

      <br /><br />

      <button onClick={calculateToll}>Calculate</button>

      <h3>
        {toll !== null &&
          (typeof toll === "number" ? `Toll: ₹${toll}` : toll)}
      </h3>
    </div>
  
    </div>
  );
}

export default Toll;
