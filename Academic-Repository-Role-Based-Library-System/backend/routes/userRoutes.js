import express from 'express';
import { User } from '../models/user.js';
import bodyParser from "body-parser";
import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";
import { promises as dnsPromises } from 'dns';

const router = express.Router();
const SECRET_KEY = "your_secret_key"; // Replace with your actual secret key

router.use(bodyParser.json());


router.post('/register', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Regular expression to validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Check if email is in valid format
        if (!emailRegex.test(email)) {
            return res.status(400).json({ error: 'Enter a valid email address' });
        }

        // Extract domain from email address
        const domain = email.split('@')[1];

        let domainExists;
        try {
            domainExists = await checkDomainExists(domain);
        } catch (error) {
            console.error('Error checking domain:', error);
            return res.status(500).json({ error: 'Error checking domain' });
        }

        if (!domainExists) {
            return res.status(400).json({ error: 'Domain does not exist' });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Hash password and create new user
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ email, password: hashedPassword });
        await newUser.save();

        res.status(201).json({ message: 'User created successfully' });
    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({ error: 'Error signing up' });
    }
});

async function checkDomainExists(domain) {
    try {
        await dnsPromises.resolve(domain, 'MX');
        return true; // Domain exists
    } catch (error) {
        console.error('Error checking domain:', error);
        return false; // Domain does not exist
    }
}



router.get('/users', async (req, res) => { // Changed from '/register' to '/users'
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: 'Unable to get users' });
    }
});

router.post('/signin', async (req, res) => {
    try {
        
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const token = jsonwebtoken.sign({ userId: user._id }, SECRET_KEY, );
        res.json({ message: 'Login successful', token }); // Return token in response
    } catch (error) {
        res.status(500).json({ error: 'Error logging in' });
    }
});

export default router;
