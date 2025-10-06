import React, { useState } from 'react';
import axios from 'axios';
import { FaUserPlus, FaUser, FaEnvelope, FaLock } from 'react-icons/fa';

const setAuthToken = (token) => {
    if (token) {
        localStorage.setItem('token', token);
        axios.defaults.headers.common['x-auth-token'] = token;
    } else {
        localStorage.removeItem('token');
        delete axios.defaults.headers.common['x-auth-token'];
    }
};

const API_URL = 'http://localhost:5000/api/auth/register';

const Register = ({ onRegisterSuccess, switchToLogin }) => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        password2: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { username, email, password, password2 } = formData;

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        
        if (password !== password2) {
            setError('كلمتا المرور غير متطابقتين.');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const res = await axios.post(API_URL, { username, email, password });
            
            setAuthToken(res.data.token);
            onRegisterSuccess(res.data.username); 
            
            alert(`تم إنشاء حسابك بنجاح، مرحباً بك يا ${res.data.username}!`);

        } catch (err) {
            console.error(err.response ? err.response.data : err.message);
            setError(err.response?.data?.msg || 'حدث خطأ أثناء التسجيل. قد يكون البريد الإلكتروني أو اسم المستخدم مستخدماً بالفعل.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div dir="rtl" className="auth-card">
            <h2 className="auth-title">
                <FaUserPlus className="icon-main" /> إنشاء حساب جديد
            </h2>
            
            {error && (
                <div className="error-message">{error}</div>
            )}

            <form onSubmit={onSubmit} className="auth-form">
                
                <div className="input-group">
                    <FaUser className="input-icon" />
                    <input
                        type="text"
                        placeholder="اسم المستخدم"
                        name="username"
                        value={username}
                        onChange={onChange}
                        required
                        className="input-field"
                    />
                </div>

                <div className="input-group">
                    <FaEnvelope className="input-icon" />
                    <input
                        type="email"
                        placeholder="البريد الإلكتروني"
                        name="email"
                        value={email}
                        onChange={onChange}
                        required
                        className="input-field"
                    />
                </div>

                <div className="input-group">
                    <FaLock className="input-icon" />
                    <input
                        type="password"
                        placeholder="كلمة المرور (6 أحرف على الأقل)"
                        name="password"
                        value={password}
                        onChange={onChange}
                        minLength="6"
                        required
                        className="input-field"
                    />
                </div>
                
                <div className="input-group">
                    <FaLock className="input-icon" />
                    <input
                        type="password"
                        placeholder="تأكيد كلمة المرور"
                        name="password2"
                        value={password2}
                        onChange={onChange}
                        minLength="6"
                        required
                        className="input-field"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="primary-btn full-width-btn"
                >
                    {loading ? 'جاري التسجيل...' : 'تسجيل'}
                </button>
            </form>
            
            <p className="auth-footer-text">
                لديك حساب بالفعل؟{' '}
                <button
                    onClick={switchToLogin}
                    className="secondary-link-btn"
                    type="button"
                >
                    تسجيل الدخول
                </button>
            </p>
        </div>
    );
};

export default Register;
