import React, { useState } from "react";
import API from "../api";

function AddPatient() {
  const role = localStorage.getItem("role");

  const [patient, setPatient] = useState({
    name: "",
    age: "",
    disease: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/patients", patient);
    alert("Patient Added");
  };

  if (role === "doctor") {
    return <p>Doctors cannot add patients</p>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" onChange={(e)=>setPatient({...patient, name:e.target.value})} placeholder="Name" />
      <input name="age" onChange={(e)=>setPatient({...patient, age:e.target.value})} placeholder="Age" />
      <input name="disease" onChange={(e)=>setPatient({...patient, disease:e.target.value})} placeholder="Disease" />
      <button>Add Patient</button>
    </form>
  );
}

export default AddPatient;
