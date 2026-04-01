import "./styles.css";
import { useState } from "react";

export default function Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mage: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="form">
      <h2>User Information Form</h2>
      <label>
        Name:{" "}
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        ></input>
      </label>

      <label>
        Email:{" "}
        <input
          type="email"
          name="email"
          placeholder="abc@gmail.com"
          value={formData.email}
          onChange={handleChange}
        ></input>
      </label>
      <label>
        Age:{" "}
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
        ></input>
      </label>
      <hr />
      <h3>Current Form Data:</h3>
      <p>Name: {formData.name || "—"}</p>
      <p>Email:{formData.email || "—"}</p>
      <p>Age:{formData.age || "—"}</p>
    </div>
  );
}
