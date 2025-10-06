import React, { useState } from 'react';
import axios from 'axios';
import { FaSignInAlt, FaEnvelope, FaLock } from 'react-icons/fa';

const setAuthToken = (token) => {
    if (token) {
        localStorage.setItem('token', token);
        axios.defaults.headers.common['x-auth-token'] = token;
    } else {
        localStorage.removeItem('token');
        delete axios.defaults.headers.common['x-auth-token'];
    }
};

const API_URL = 'http://localhost:5000/api/auth/login';

const Login = ({ onLoginSuccess, switchToRegister }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { email, password } = formData;

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await axios.post(API_URL, formData);
            setAuthToken(res.data.token);
            onLoginSuccess(res.data.username); 
            alert(`مرحباً بك مجدداً يا ${res.data.username}!`);

        } catch (err) {
            console.error(err.response ? err.response.data : err.message);
            setError(err.response?.data?.msg || 'حدث خطأ أثناء تسجيل الدخول. تحقق من بياناتك.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div dir="rtl" className="auth-card">
            <h2 className="auth-title">
                <FaSignInAlt className="icon-main" /> تسجيل الدخول
            </h2>
            
            {error && (
                <div className="error-message">{error}</div>
            )}

            <form onSubmit={onSubmit} className="auth-form">
                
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
                        placeholder="كلمة المرور"
                        name="password"
                        value={password}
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
                    {loading ? 'جاري الدخول...' : 'دخول'}
                </button>
            </form>

            <p className="auth-footer-text">
                ليس لديك حساب؟{' '}
                <button
                    onClick={switchToRegister}
                    className="secondary-link-btn"
                    type="button"
                >
                    سجل الآن
                </button>
            </p>
        </div>
    );
};

export default Login;
