const express = require('express')
const mongoose = require('mongoose')
const path = require('path')
const cors = require('cors')
const port = 3000

const app = express();

// Middleware to parse form data and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());
// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/clientdata')
const db = mongoose.connection
db.once('open', () => {
    console.log("Mongodb connection successful")
})

// Schema and Model
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    text: String,
    floatingTextarea2: String
})

const Users = mongoose.model("data", userSchema)

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../about.html'))
})
 
app.post('/post', async (req, res) => {
    try {
        const { name, email, text, floatingTextarea2 } = req.body;
        
        // Basic server-side validation
        if (!name || !email || !text || !floatingTextarea2) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const user = new Users({
            name,
            email,
            text,
            floatingTextarea2
        });

        await user.save();
        console.log("Saved to DB:", user);
        
        res.status(200).json({ message: "Form Submission Successful" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error saving data" });
    }
})

// Start server
app.listen(port, () => {
    console.log(`Server started on http://localhost:${port}`)
})