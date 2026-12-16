
import React, { useContext, useState } from 'react';
import UserContext from './UserContext';
import '../css/style.css';
import '../css/style2.css';

import { useNavigate } from 'react-router-dom';
import { userLogin } from '../api/authAPI';
import { loginUser } from '../utils/authUtils';

export default function Login() {
    const userData = useContext(UserContext);
    const navigate = useNavigate();

    const [username, setName] = useState('');
    const [password, setPwd] = useState('');
    const [serverResponse, setServerResponse] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setServerResponse('');

        if (!username.trim() || !password) {
            setServerResponse('Please enter your username and password.');
            return;
        }

        setLoading(true);

        try {
            const params = {
                username: username.trim(),
                password
            };

            const data = await userLogin(params);

            loginUser(data);
            userData.setUserRole(data.role);

            navigate('/packages', { replace: true });

        } catch (error) {
            setServerResponse(
                error.message || 'Unable to login. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="trv-login-page">

            <div className="trv-login-container">

                {/* Left visual section */}
                <section className="trv-login-visual">
                    <div className="trv-login-visual-overlay"></div>

                    <div className="trv-login-brand">
                        <span className="trv-login-brand-icon">
                            <i className="bi bi-globe-americas"></i>
                        </span>
                        <span>TRIVO WORLD</span>
                    </div>

                    <div className="trv-login-visual-content">
                        <span className="trv-login-eyebrow">
                            YOUR JOURNEY BEGINS HERE
                        </span>

                        <h1>
                            The world is waiting.
                            <br />
                            <span>Let's explore.</span>
                        </h1>

                        <p>
                            Discover amazing destinations, create
                            unforgettable memories and experience
                            the joy of travelling.
                        </p>
                    </div>

                    <div className="trv-login-visual-footer">
                        <i className="bi bi-geo-alt"></i>
                        Every journey tells a story.
                    </div>
                </section>

                {/* Right login section */}
                <section className="trv-login-form-section">

                    <div className="trv-login-form-wrapper">

                        <div className="trv-login-mobile-brand">
                            <i className="bi bi-globe-americas"></i>
                            TRIVO WORLD
                        </div>

                        <div className="trv-login-heading">
                            <span className="trv-login-eyebrow">
                                WELCOME BACK
                            </span>

                            <h2>Login to your account</h2>

                            <p>
                                Enter your details to continue your journey.
                            </p>
                        </div>

                        <form onSubmit={handleLogin}>

                            <div className="trv-login-field">
                                <label htmlFor="login-username">
                                    User Name
                                </label>

                                <div className="trv-login-input-wrapper">
                                    <i className="bi bi-person"></i>

                                    <input
                                        id="login-username"
                                        type="text"
                                        placeholder="Enter your username"
                                        value={username}
                                        onChange={(e) => {
                                            setName(e.target.value);
                                            setServerResponse('');
                                        }}
                                        autoComplete="username"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="trv-login-field">
                                <label htmlFor="login-password">
                                    Password
                                </label>

                                <div className="trv-login-input-wrapper">
                                    <i className="bi bi-lock"></i>

                                    <input
                                        id="login-password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => {
                                            setPwd(e.target.value);
                                            setServerResponse('');
                                        }}
                                        autoComplete="current-password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="trv-login-password-toggle"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        aria-label={
                                            showPassword
                                                ? 'Hide password'
                                                : 'Show password'
                                        }
                                    >
                                        <i className={`bi ${
                                            showPassword
                                                ? 'bi-eye-slash'
                                                : 'bi-eye'
                                        }`}></i>
                                    </button>
                                </div>
                            </div>

                            <div className="trv-login-options">
                                <button
                                    type="button"
                                    className="trv-login-forgot"
                                    onClick={() =>
                                        setServerResponse(
                                            'Please contact the administrator for password assistance.'
                                        )
                                    }
                                >
                                    Forgot password?
                                </button>
                            </div>

                            {serverResponse && (
                                <div
                                    className="trv-login-error"
                                    role="alert"
                                >
                                    <i className="bi bi-exclamation-circle"></i>
                                    {serverResponse}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="trv-login-submit"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="trv-login-spinner"></span>
                                        Signing in...
                                    </>
                                ) : (
                                    <>
                                        Login
                                        <i className="bi bi-arrow-right"></i>
                                    </>
                                )}
                            </button>

                        </form>

                        <div className="trv-login-signup">
                            <span>Don't have an account?</span>

                            <button
                                type="button"
                                onClick={() =>
                                    navigate('/signup', { replace: true })
                                }
                            >
                                Sign Up
                            </button>
                        </div>

                        <div className="trv-login-bottom">
                            Secure access to your travel experience
                        </div>

                    </div>
                </section>

            </div>
        </main>
    );
}
