// routes/favorites.js
import express from 'express';
import auth from '../middleware/auth.js';
import User from '../models/User.js';

const router = express.Router();

// @route   POST /api/favorites/toggle
// @desc    إضافة أو إزالة تلاوة من المفضلة
router.post('/toggle', auth, async (req, res) => {
    const { surahId, reciterId, reciterName } = req.body;
    const newRecitation = { surahId, reciterId, reciterName };

    try {
        const user = await User.findById(req.user);

        // التحقق مما إذا كانت التلاوة موجودة بالفعل في المفضلة
        const isFavorite = user.favoriteRecitations.some(fav => 
            fav.surahId === surahId && fav.reciterId === reciterId
        );

        if (isFavorite) {
            // الإزالة (Delete/Pull)
            user.favoriteRecitations = user.favoriteRecitations.filter(fav =>
                !(fav.surahId === surahId && fav.reciterId === reciterId)
            );
            await user.save();
            return res.json({ msg: 'تمت إزالة التلاوة من المفضلة.', action: 'removed' });
        } else {
            // الإضافة (Add/Push)
            user.favoriteRecitations.push(newRecitation);
            await user.save();
            return res.json({ msg: 'تمت إضافة التلاوة إلى المفضلة.', action: 'added' });
        }

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/favorites
// @desc    الحصول على جميع التفضيلات للمستخدم
router.get('/', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user);
        res.json(user.favoriteRecitations);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

export default router;