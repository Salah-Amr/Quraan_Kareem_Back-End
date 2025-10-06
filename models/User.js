// models/User.js
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    // مصفوفة لتخزين التلاوات المفضلة
    favoriteRecitations: [
        {
            surahId: { type: Number, required: true },
            reciterId: { type: Number, required: true },
            reciterName: { type: String, required: true },
        }
    ]
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);
export default User;