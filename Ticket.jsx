import React,{useState} from 'react'
function Ticket() {
  const [age, setAge] = useState("");
  const [price, setPrice] = useState(null);
  const [category, setCategory] = useState("");

  const calculatePrice = () => {
    if (!age) {
      alert("Please enter age");
      return;
    }

    let ticketPrice = 0;
    let ticketCategory = "";

    if (age < 12) {
      ticketPrice = 100;
      ticketCategory = "Child";
    } else if (age >= 60) {
      ticketPrice = 120;
      ticketCategory = "Senior Citizen";
    } else {
      ticketPrice = 200;
      ticketCategory = "Adult";
    }

    setPrice(ticketPrice);
    setCategory(ticketCategory);
  };

  return (
    <div>
       <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>🎬 Movie Ticket Price Calculator</h2>

      <input
        type="number"
        placeholder="Enter your age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        style={{ padding: "10px", width: "200px" }}
      />

      <br /><br />

      <button onClick={calculatePrice} style={{ padding: "10px 20px" }}>
        Calculate
      </button>

      {price !== null && (
        <div style={{ marginTop: "20px" }}>
          <h3>Category: {category}</h3>
          <h3>Ticket Price: ₹{price}</h3>
        </div>
      )}
    </div>
  
    </div>
  )
}

export default Ticket;
