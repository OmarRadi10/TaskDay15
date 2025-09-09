const { usersData } = require('../models/users');
const bcrypt = require('bcrypt');

// Store OTPs 
const otpStore = {};

// 6-digit OTP
const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000);
};

// Send OTP to email
const sendOtp = async (req, res) => {
    try {
        const { email } = req.body;
        
        if (!email) {
            return res.json({ message: 'Email is required' });
        }
        

        const user = await usersData.findOne({ email });
        if (!user) {
            return res.json({ message: 'User not found' });
        }
        
        // Generate OTP
        const otp = generateOTP();
        
        // Store time 5m
        otpStore[email] = {
            otp,
            expiresAt: Date.now() + 5 * 60 * 1000 
        };
        
        console.log(`OTP for ${email}: ${otp}`);
        
        res.json({ message: 'OTP sent successfully' });
    } catch (error) {
        console.error(error);
        res.json({ message: 'Server error' });
    }
};

// Reset pass
const forgotPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;
        
        if (!email || !otp || !newPassword) {
            return res.status(400).json({ message: 'email - OTP - new password are required' });
        }
        
        // Check OTP 
        const otpData = otpStore[email];
        if (!otpData) {
            return res.status(400).json({ message: 'OTP not found' });
        }
        
        // Check OTP
        if (Date.now() > otpData.expiresAt) {
            delete otpStore[email];
            return res.status(400).json({ message: 'OTP has expired. Please request a new one' });
        }
        
        // Check OTP 
        if (parseInt(otp) !== otpData.otp) {
            return res.status(400).json({ message: 'Invalid OTP' });
        }
        
        // Find user
        const user = await usersData.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        // Hash password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        
        // Update
        await usersData.findByIdAndUpdate(user._id, { password: hashedPassword });
        
        // Remove OTP 
        delete otpStore[email];
        
        res.json({ message: 'Password reset successfully' });
    } catch (error) {
        console.error(error);
        res.json({ message: 'Server error' });
    }
};

module.exports = {
    sendOtp,
    forgotPassword
};