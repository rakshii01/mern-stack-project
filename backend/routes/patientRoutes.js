const express = require("express");
const Patient = require("../models/Patient");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const router = express.Router();

// Only admin & receptionist can add patients
router.post("/", auth, role(["admin", "receptionist"]), async (req, res) => {
  const patient = new Patient(req.body);
  await patient.save();
  res.json(patient);
});

// All logged-in users can view patients
router.get("/", auth, async (req, res) => {
  const patients = await Patient.find();
  res.json(patients);
});

module.exports = router;
