
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

import {
    getUserProfile,
    updateUserProfile,
    changeUserPassword
} from '../api/authAPI';

import '../css/style.css';
import '../css/style2.css';

export default function Profile() {
    const token = localStorage.getItem('access_token');
    const id = localStorage.getItem('userID');

    const [profile, setProfile] = useState(null);
    const [originalProfile, setOriginalProfile] = useState(null);

    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [savingProfile, setSavingProfile] = useState(false);
    const [savingPassword, setSavingPassword] = useState(false);

    const [profileMessage, setProfileMessage] = useState('');
    const [profileError, setProfileError] = useState('');

    const [passwordData, setPasswordData] = useState({
        current_password: '',
        new_password: '',
        confirm_password: ''
    });

    const [passwordMessage, setPasswordMessage] = useState('');
    const [passwordError, setPasswordError] = useState('');

    const [visiblePasswords, setVisiblePasswords] = useState({
        current_password: false,
        new_password: false,
        confirm_password: false
    });

    // Redirect unauthenticated users
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Fetch profile
    useEffect(() => {
        const getUserDetails = async () => {
            setLoading(true);

            try {
                if (!id) {
                    throw new Error('User information is unavailable. Please login again.');
                }

                const data = await getUserProfile(id);
                setProfile(data);

            } catch (error) {
                setProfileError(error.message || 'Unable to load profile.');
            } finally {
                setLoading(false);
            }
        };

        getUserDetails();
    }, [id]);

    // Profile input changes
    const handleProfileChange = (e) => {
        const { name, value } = e.target;

        setProfile(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Enable edit mode
    const handleEdit = () => {
        setOriginalProfile({ ...profile });
        setIsEditing(true);
        setProfileMessage('');
        setProfileError('');
    };

    // Cancel editing
    const handleCancel = () => {
        setProfile(originalProfile);
        setOriginalProfile(null);
        setIsEditing(false);
        setProfileMessage('');
        setProfileError('');
    };

    // Save profile
    const handleSaveProfile = async (e) => {
        e.preventDefault();

        setProfileMessage('');
        setProfileError('');

        setSavingProfile(true);

        try {
            const data = await updateUserProfile(id, profile);

            // Use the updated profile returned by the API if available
            if (data && typeof data === 'object') {
                setProfile(data);
            }

            setOriginalProfile(null);
            setIsEditing(false);
            setProfileMessage('Profile updated successfully.');

        } catch (error) {
            setProfileError(error.message || 'Unable to update profile.');
        } finally {
            setSavingProfile(false);
        }
    };

    // Password input changes
    const handlePasswordChange = (e) => {
        const { name, value } = e.target;

        setPasswordData(prev => ({
            ...prev,
            [name]: value
        }));

        setPasswordMessage('');
        setPasswordError('');
    };

    // Toggle password visibility
    const togglePasswordVisibility = (field) => {
        setVisiblePasswords(prev => ({
            ...prev,
            [field]: !prev[field]
        }));
    };

    // Change password
    const handleChangePassword = async (e) => {
        e.preventDefault();

        setPasswordMessage('');
        setPasswordError('');

        if (
            !passwordData.current_password ||
            !passwordData.new_password ||
            !passwordData.confirm_password
        ) {
            setPasswordError('Please fill in all password fields.');
            return;
        }

        if (passwordData.new_password !== passwordData.confirm_password) {
            setPasswordError('New password and confirm password do not match.');
            return;
        }

        if (passwordData.current_password === passwordData.new_password) {
            setPasswordError('New password must be different from your current password.');
            return;
        }

        setSavingPassword(true);

        try {
            await changeUserPassword(id, {
                oldPassword: passwordData.current_password,
                password: passwordData.new_password
            });

            setPasswordData({
                current_password: '',
                new_password: '',
                confirm_password: ''
            });

            setVisiblePasswords({
                current_password: false,
                new_password: false,
                confirm_password: false
            });

            setPasswordMessage('Password changed successfully.');

        } catch (error) {
            setPasswordError(error.message || 'Unable to change password.');
        } finally {
            setSavingPassword(false);
        }
    };

    const fields = [
        { label: 'Full Name', name: 'name', icon: 'bi-person' },
        { label: 'Email Address', name: 'email', type: 'email', icon: 'bi-envelope' },
        { label: 'Phone Number', name: 'phone', type: 'tel', icon: 'bi-telephone' },
        { label: 'Date of Birth', name: 'dob', type: 'date', icon: 'bi-calendar3' },
        { label: 'Passport Number', name: 'passport', icon: 'bi-passport' }
    ];

    const passwordFields = [
        {
            label: 'Current Password',
            name: 'current_password',
            placeholder: 'Enter current password'
        },
        {
            label: 'New Password',
            name: 'new_password',
            placeholder: 'Enter new password'
        },
        {
            label: 'Confirm New Password',
            name: 'confirm_password',
            placeholder: 'Confirm new password'
        }
    ];

    if (loading) {
        return (
            <div className="trv-profile-loading">
                <div className="trv-profile-spinner"></div>
                <p>Loading your profile...</p>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="trv-profile-loading">
                <i className="bi bi-exclamation-circle"></i>
                <h4>Unable to load profile</h4>
                <p>{profileError || 'Please try again later.'}</p>
            </div>
        );
    }

    return (
        <main className="trv-profile-page">

            <div className="container">

                {/* Page heading */}
                <div className="trv-profile-heading">
                    <div>
                        <span className="trv-profile-eyebrow">
                            MY ACCOUNT
                        </span>
                        <h2>Personal Details</h2>
                        <p>Manage your personal information and account security.</p>
                    </div>
                </div>

                {/* Profile header */}
                <section className="trv-profile-banner">
                    <div className="trv-profile-avatar">
                        {profile.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>

                    <div className="trv-profile-banner-info">
                        <h3>{profile.name || 'User'}</h3>
                        <p>{profile.email}</p>
                        <span>
                            <i className="bi bi-shield-check"></i>
                            Trivo World Member
                        </span>
                    </div>
                </section>

                {/* Personal information */}
                <section className="trv-profile-section">

                    <div className="trv-profile-section-heading">
                        <div>
                            <span className="trv-profile-section-icon">
                                <i className="bi bi-person-lines-fill"></i>
                            </span>
                            <div>
                                <h3>Personal Information</h3>
                                <p>Your basic personal and contact details.</p>
                            </div>
                        </div>

                        {!isEditing && (
                            <button
                                type="button"
                                className="trv-profile-edit-btn"
                                onClick={handleEdit}
                            >
                                <i className="bi bi-pencil-square"></i>
                                Edit Profile
                            </button>
                        )}
                    </div>

                    <form onSubmit={handleSaveProfile}>

                        <div className="trv-profile-fields">

                            {fields.map(field => (
                                <div
                                    className="trv-profile-field"
                                    key={field.name}
                                >
                                    <label htmlFor={`profile-${field.name}`}>
                                        {field.label}
                                    </label>

                                    <div className={`trv-profile-input-wrapper ${
                                        !isEditing ? 'is-readonly' : ''
                                    }`}>
                                        <i className={`bi ${field.icon}`}></i>

                                        <input
                                            id={`profile-${field.name}`}
                                            type={field.type || 'text'}
                                            name={field.name}
                                            value={profile[field.name] || ''}
                                            readOnly={!isEditing}
                                            onChange={handleProfileChange}
                                        />
                                    </div>
                                </div>
                            ))}

                            <div className="trv-profile-field trv-profile-full">
                                <label htmlFor="profile-address">
                                    Address
                                </label>

                                <div className={`trv-profile-input-wrapper trv-profile-textarea-wrapper ${
                                    !isEditing ? 'is-readonly' : ''
                                }`}>
                                    <i className="bi bi-geo-alt"></i>

                                    <textarea
                                        id="profile-address"
                                        name="address"
                                        rows="3"
                                        value={profile.address || ''}
                                        readOnly={!isEditing}
                                        onChange={handleProfileChange}
                                    />
                                </div>
                            </div>

                        </div>

                        {profileError && (
                            <div className="trv-profile-error" role="alert">
                                <i className="bi bi-exclamation-circle"></i>
                                {profileError}
                            </div>
                        )}

                        {profileMessage && (
                            <div className="trv-profile-success" role="status">
                                <i className="bi bi-check-circle"></i>
                                {profileMessage}
                            </div>
                        )}

                        {isEditing && (
                            <div className="trv-profile-actions">
                                <button
                                    type="button"
                                    className="trv-profile-cancel-btn"
                                    onClick={handleCancel}
                                    disabled={savingProfile}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="trv-profile-save-btn"
                                    disabled={savingProfile}
                                >
                                    {savingProfile ? (
                                        <>
                                            <span className="trv-profile-button-spinner"></span>
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-check-lg"></i>
                                            Save Changes
                                        </>
                                    )}
                                </button>
                            </div>
                        )}

                    </form>
                </section>

                {/* Password section */}
                <section className="trv-profile-section trv-profile-password-section">

                    <div className="trv-profile-section-heading">
                        <div>
                            <span className="trv-profile-section-icon">
                                <i className="bi bi-shield-lock"></i>
                            </span>
                            <div>
                                <h3>Account Security</h3>
                                <p>Update your password to keep your account secure.</p>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleChangePassword}>

                        <div className="trv-profile-password-fields">

                            {passwordFields.map(field => (
                                <div
                                    className="trv-profile-field"
                                    key={field.name}
                                >
                                    <label htmlFor={`password-${field.name}`}>
                                        {field.label}
                                    </label>

                                    <div className="trv-profile-input-wrapper">
                                        <i className="bi bi-lock"></i>

                                        <input
                                            id={`password-${field.name}`}
                                            type={
                                                visiblePasswords[field.name]
                                                    ? 'text'
                                                    : 'password'
                                            }
                                            name={field.name}
                                            placeholder={field.placeholder}
                                            value={passwordData[field.name]}
                                            onChange={handlePasswordChange}
                                            autoComplete="off"
                                        />

                                        <button
                                            type="button"
                                            className="trv-profile-password-toggle"
                                            onClick={() =>
                                                togglePasswordVisibility(field.name)
                                            }
                                            aria-label={
                                                visiblePasswords[field.name]
                                                    ? 'Hide password'
                                                    : 'Show password'
                                            }
                                        >
                                            <i className={`bi ${
                                                visiblePasswords[field.name]
                                                    ? 'bi-eye-slash'
                                                    : 'bi-eye'
                                            }`}></i>
                                        </button>
                                    </div>
                                </div>
                            ))}

                        </div>

                        {passwordError && (
                            <div className="trv-profile-error" role="alert">
                                <i className="bi bi-exclamation-circle"></i>
                                {passwordError}
                            </div>
                        )}

                        {passwordMessage && (
                            <div className="trv-profile-success" role="status">
                                <i className="bi bi-check-circle"></i>
                                {passwordMessage}
                            </div>
                        )}

                        <div className="trv-profile-actions">
                            <button
                                type="submit"
                                className="trv-profile-save-btn"
                                disabled={savingPassword}
                            >
                                {savingPassword ? (
                                    <>
                                        <span className="trv-profile-button-spinner"></span>
                                        Updating...
                                    </>
                                ) : (
                                    <>
                                        <i className="bi bi-shield-check"></i>
                                        Update Password
                                    </>
                                )}
                            </button>
                        </div>

                    </form>
                </section>

            </div>
        </main>
    );
}
