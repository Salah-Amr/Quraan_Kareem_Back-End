// routes/auth.js
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

// @route   POST /api/auth/register
// @desc    تسجيل مستخدم جديد
router.post('/register', async (req, res) => {
    const { username, email, password } = req.body;

    try {
        // التحقق من وجود المستخدم مسبقاً
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'المستخدم موجود مسبقاً.' });
        }

        user = new User({ username, email, password });

        // تشفير كلمة المرور
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();

        // إنشاء وتوقيع الـ Token
        const payload = { userId: user.id };
        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1h' }, // صلاحية التوكن ساعة واحدة
            (err, token) => {
                if (err) throw err;
                res.json({ token, username: user.username });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/auth/login
// @desc    دخول المستخدم
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // التحقق من وجود المستخدم
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ msg: 'بيانات الاعتماد غير صحيحة.' });
        }

        // مقارنة كلمة المرور
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'بيانات الاعتماد غير صحيحة.' });
        }

        // إنشاء وإرجاع الـ Token
        const payload = { userId: user.id };
        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1h' },
            (err, token) => {
                if (err) throw err;
                res.json({ token, username: user.username });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

export default router;