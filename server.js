// server.js
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import favoriteRoutes from './routes/favorites.js';
import cors from 'cors'; // للسماح للفرونت إند بالاتصال

dotenv.config();

const app = express();

// Middleware
app.use(express.json()); // لقبول بيانات JSON في الطلبات
app.use(cors()); // السماح لـ React (التي تعمل على Port مختلف) بالاتصال

// الاتصال بقاعدة البيانات
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB successfully.'))
.catch(err => console.error('❌ Database connection error:', err));

// تعريف مسارات الـ API
app.use('/api/auth', authRoutes); // مسارات التسجيل والدخول
app.use('/api/favorites', favoriteRoutes); // مسارات التفضيلات

// تشغيل الخادم
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});