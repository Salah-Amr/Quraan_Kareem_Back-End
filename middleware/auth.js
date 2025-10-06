// middleware/auth.js
import jwt from 'jsonwebtoken';

const auth = (req, res, next) => {
    // الحصول على التوكن من الهيدر
    const token = req.header('x-auth-token');

    // التحقق مما إذا كان هناك توكن
    if (!token) {
        return res.status(401).json({ msg: 'لا يوجد توكن، إذن مرفوض.' });
    }

    try {
        // التحقق من صلاحية التوكن
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // إضافة معرف المستخدم إلى الطلب
        req.user = decoded.userId;
        next();
    } catch (e) {
        res.status(401).json({ msg: 'التوكن غير صالح.' });
    }
};

export default auth;