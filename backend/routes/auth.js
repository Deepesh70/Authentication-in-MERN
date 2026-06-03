import express from 'express';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import { preprocess, z } from 'zod';
import User from '../models/User.js';
import { requireAuth } from '../middleware/requireAuth.js';


const router = express.Router();

const authSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8, 'Password must be at least 8 characters')
});

const cookieConfig = {
    httpOnly: true,
    secure: process.env.NODE_ENV=== 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: 15* 60 *1000
};


//Signup

router.post('/signup', async(req, res) => {
    try {
        const { email, password } = authSchema.parse(req.body);
        const existingUser = await User.findOne({ email });
        if(existingUser ) return res.status(409).json({error:"Email in use"});
        const passwordHash = await argon2.hash(password);
        await User.create({ email, passwordHash });

        res.status(201).json({ message: "user created. Please log in."});
    } catch(error){
        res.status(400).json({error: error.message});
    }
});


//login

router.post('/login', async(req, res) => {
    try {
        const { email, password }= authSchema.parse(req.body);

        const user = await User.findOne( { email }).select('+passwordHash');
        if(!user) return res.status(401).json({ error: "Invalid credentials"});
        
        const isValid = await argon2.verify(user.passwordHash, password);
        if(!isValid) return res.status(401).json({error:"Invalid credetials"});

        const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '15m'
            }
        );

        res.cookie('accessToken', token, cookieConfig)
        .json({message: "Logged in", user:{ id: user._id, email: user.email}});
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


router.get('/me', requireAuth, async(req, res) => {
    try {
        const user = await User.findById(req.user.userId);
        if(!user) return res.status(404).json({ error: "User not found "});
        res.json({ user: {id: user._id, email: user.email, role: user.role}});
    } catch(error) { 
        res.status(500).json({ error: "Server error"});
    }
});

router.post('/logout', (req, res) => {
    res.clearCookie('accessToken', {
        httpOnly:true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none': 'lax',
    }).json({ message: 'Logged out successfully'});
});

export default router;