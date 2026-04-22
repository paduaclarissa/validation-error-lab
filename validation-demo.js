const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.post('/api/register', (req, res) => {
    const { email, password, age } = req.body;

    if (!email || !password || !age) {
        return res.status(400).json({
            success: false,
            message: "Validation Error: All fields (email, password, age) are required."
        });
    }

    if (!email.includes('@')) {
        return res.status(400).json({
            success: false,
            message: "Validation Error: Please provide a valid email address."
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: "Validation Error: Password must be at least 8 characters long."
        });
    }

    if (isNaN(age)) {
        return res.status(400).json({
            success: false,
            message: "Validation Error: Age must be a numerical value."
        });
    }

    res.status(200).json({
        success: true,
        message: "User validated and registered successfully!"
    });
});

app.listen(PORT, () => {
    console.log(`Validation Demo running at http://localhost:${PORT}`);
});