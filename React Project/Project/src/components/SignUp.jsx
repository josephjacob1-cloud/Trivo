
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signUpUser } from '../api/authAPI';
import '../css/style.css';
import '../css/style2.css';

export default function SignUp() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [dob, setDOB] = useState('');
    const [passport, setPassport] = useState('');
    const [address, setAddress] = useState('');
    const [password, setPassword] = useState('');
    const [password2, setPassword2] = useState('');

    const [serverResponse, setServerResponse] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const userRegister = async (e) => {
        e.preventDefault();
        setServerResponse('');

        const fields = [
            name,
            phone,
            email,
            dob,
            passport,
            address
        ];

        if (fields.some(field => !field.trim())) {
            setServerResponse('Please complete all the required fields.');
            return;
        }

        if (!password || !password2) {
            setServerResponse('Please enter and confirm your password.');
            return;
        }

        if (password !== password2) {
            setServerResponse('Passwords do not match.');
            return;
        }

        setLoading(true);

        try {
            const params = {
                email: email.trim(),
                name: name.trim(),
                phone: phone.trim(),
                dob,
                passport: passport.trim(),
                address: address.trim(),
                password
            };

            await signUpUser(params);

            navigate('/login', {
                replace: true,
                state: {
                    registrationSuccess: true
                }
            });

        } catch (error) {
            setServerResponse(`Registration failed: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="trv-signup-page">

            <div className="trv-signup-container">

                {/* Left visual section */}
                <section className="trv-signup-visual">
                    <div className="trv-signup-visual-overlay"></div>

                    <div className="trv-signup-brand">
                        <span className="trv-signup-brand-icon">
                            <i className="bi bi-globe-americas"></i>
                        </span>
                        TRIVO WORLD
                    </div>

                    <div className="trv-signup-visual-content">
                        <span className="trv-signup-eyebrow">
                            DISCOVER MORE. EXPERIENCE MORE.
                        </span>

                        <h1>
                            Your next great
                            <br />
                            <span>journey starts here.</span>
                        </h1>

                        <p>
                            Create your account and get ready to discover
                            wonderful places, exciting experiences and
                            unforgettable journeys.
                        </p>
                    </div>

                    <div className="trv-signup-visual-footer">
                        <i className="bi bi-airplane"></i>
                        Explore the world with Trivo World.
                    </div>
                </section>

                {/* Registration form */}
                <section className="trv-signup-form-section">

                    <div className="trv-signup-form-wrapper">

                        <div className="trv-signup-mobile-brand">
                            <i className="bi bi-globe-americas"></i>
                            TRIVO WORLD
                        </div>

                        <div className="trv-signup-heading">
                            <span className="trv-signup-eyebrow">
                                JOIN TRIVO WORLD
                            </span>

                            <h2>Create your account</h2>

                            <p>
                                Register to start planning your next adventure.
                            </p>
                        </div>

                        <form onSubmit={userRegister}>

                            <div className="trv-signup-fields">

                                <div className="trv-signup-field">
                                    <label htmlFor="signup-name">
                                        Full Name
                                    </label>

                                    <div className="trv-signup-input-wrapper">
                                        <i className="bi bi-person"></i>
                                        <input
                                            id="signup-name"
                                            type="text"
                                            placeholder="Enter your full name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            autoComplete="name"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="trv-signup-field">
                                    <label htmlFor="signup-phone">
                                        Phone Number
                                    </label>

                                    <div className="trv-signup-input-wrapper">
                                        <i className="bi bi-telephone"></i>
                                        <input
                                            id="signup-phone"
                                            type="tel"
                                            placeholder="Enter your phone number"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            autoComplete="tel"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="trv-signup-field trv-signup-full">
                                    <label htmlFor="signup-email">
                                        Email Address
                                    </label>

                                    <div className="trv-signup-input-wrapper">
                                        <i className="bi bi-envelope"></i>
                                        <input
                                            id="signup-email"
                                            type="email"
                                            placeholder="Enter your email address"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            autoComplete="email"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="trv-signup-field">
                                    <label htmlFor="signup-dob">
                                        Date of Birth
                                    </label>

                                    <div className="trv-signup-input-wrapper">
                                        <i className="bi bi-calendar3"></i>
                                        <input
                                            id="signup-dob"
                                            type="date"
                                            value={dob}
                                            onChange={(e) => setDOB(e.target.value)}
                                            autoComplete="bday"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="trv-signup-field">
                                    <label htmlFor="signup-passport">
                                        Passport Number
                                    </label>

                                    <div className="trv-signup-input-wrapper">
                                        <i className="bi bi-passport"></i>
                                        <input
                                            id="signup-passport"
                                            type="text"
                                            placeholder="Passport number"
                                            value={passport}
                                            onChange={(e) => setPassport(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="trv-signup-field trv-signup-full">
                                    <label htmlFor="signup-address">
                                        Address
                                    </label>

                                    <div className="trv-signup-input-wrapper trv-signup-textarea-wrapper">
                                        <i className="bi bi-geo-alt"></i>
                                        <textarea
                                            id="signup-address"
                                            placeholder="Enter your contact address"
                                            value={address}
                                            onChange={(e) => setAddress(e.target.value)}
                                            rows="2"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="trv-signup-field">
                                    <label htmlFor="signup-password">
                                        Set Password
                                    </label>

                                    <div className="trv-signup-input-wrapper">
                                        <i className="bi bi-lock"></i>
                                        <input
                                            id="signup-password"
                                            type={showPassword ? 'text' : 'password'}
                                            placeholder="Create password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            autoComplete="new-password"
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="trv-signup-password-toggle"
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                                        >
                                            <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                                        </button>
                                    </div>
                                </div>

                                <div className="trv-signup-field">
                                    <label htmlFor="signup-confirm-password">
                                        Confirm Password
                                    </label>

                                    <div className="trv-signup-input-wrapper">
                                        <i className="bi bi-shield-lock"></i>
                                        <input
                                            id="signup-confirm-password"
                                            type={showConfirmPassword ? 'text' : 'password'}
                                            placeholder="Confirm password"
                                            value={password2}
                                            onChange={(e) => setPassword2(e.target.value)}
                                            autoComplete="new-password"
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="trv-signup-password-toggle"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                                        >
                                            <i className={`bi ${showConfirmPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                                        </button>
                                    </div>
                                </div>

                            </div>

                            {serverResponse && (
                                <div className="trv-signup-error" role="alert">
                                    <i className="bi bi-exclamation-circle"></i>
                                    {serverResponse}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="trv-signup-submit"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="trv-signup-spinner"></span>
                                        Creating Account...
                                    </>
                                ) : (
                                    <>
                                        Create Account
                                        <i className="bi bi-arrow-right"></i>
                                    </>
                                )}
                            </button>

                        </form>

                        <div className="trv-signup-login">
                            <span>Already have an account?</span>

                            <button
                                type="button"
                                onClick={() => navigate('/login', { replace: true })}
                            >
                                Login
                            </button>
                        </div>

                        <div className="trv-signup-bottom">
                            Your journey begins with Trivo World.
                        </div>

                    </div>
                </section>

            </div>
        </main>
    );
}
