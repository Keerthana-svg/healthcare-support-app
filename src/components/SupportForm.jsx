import { useState } from "react";

function SupportForm() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    contact: "",
    symptoms: ""
  });

  const [response, setResponse] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const generateSummary = (symptoms) => {
    const text = symptoms.toLowerCase();

    if (text.includes("fever")) {
      return "Possible viral infection detected. Please monitor your temperature and stay hydrated.";
    } 
    else if (text.includes("diabetes")) {
      return "Symptoms may be related to diabetes. Kindly check your blood sugar levels.";
    } 
    else if (text.includes("cough")) {
      return "Persistent cough identified. Medical consultation is recommended.";
    } 
    else {
      return "Our healthcare volunteer will review your request and contact you shortly.";
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const aiResponse = generateSummary(formData.symptoms);
    setResponse(aiResponse);
  };

  return (
    <div className="container">

      {/* App Title */}
      <h1 style={{ textAlign: "center", color: "#00bfff" }}>
        CareBridge
      </h1>

      <h2>Healthcare Support Form</h2>

      {/* NGO Tagline */}
      <p>
        Supporting rural communities with quick healthcare guidance.
      </p>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="contact"
          placeholder="Contact Number"
          onChange={handleChange}
          required
        />

        <textarea
          name="symptoms"
          placeholder="Describe your symptoms"
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Submit Request</button>
      </form>

      {response && (
        <div className="ai-response">
          <h4 style={{ color: "#00bfff" }}>
            AI Support Suggestion:
          </h4>
          <p>{response}</p>
        </div>
      )}

    </div>
  );
}

export default SupportForm;

