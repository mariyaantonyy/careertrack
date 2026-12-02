const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 5000;

app.use(cors());
app.use(express.json());

// Applications array
let applications = [
    {
        id: 1,
        company: "Google",
        role: "Software Intern",
        status: "Applied"
    },
    {
        id: 2,
        company: "Microsoft",
        role: "Web Developer Intern",
        status: "Interview"
    }
];

// Welcome route
app.get("/", (req, res) => {
    res.send("Welcome to CareerTrack Backend!");
});

// GET all applications
app.get("/api/applications", (req, res) => {
    res.json(applications);
});

// POST a new application
app.post("/api/applications", (req, res) => {

    const newApplication = {
        id: Date.now(),
        company: req.body.company,
        role: req.body.role,
        status: req.body.status
    };

    applications.push(newApplication);

    res.status(201).json(newApplication);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});