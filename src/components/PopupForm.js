import React, { useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaCommentAlt } from 'react-icons/fa'; // Font Awesome icons
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import '../Popupform.css'; // Include the CSS file for custom styling

const PopupForm1 = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false); // Loading state
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const validateEmailAndPhone = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            phoneRegex = /^\+1\d{10}$/;

        if (!emailRegex.test(formData.email))
            Swal.fire('Error', 'Invalid email address', 'error');

        if (!phoneRegex.test(formData.phone))
            Swal.fire('Error', 'Invalid Phone number. Example: +19876543210', 'error');

        return phoneRegex.test(formData.phone) && emailRegex.test(formData.email);
    };


    const validateFormFields = (formFieldName = null) => {
        let isValid = true
        const regexes = {
            name: /^[A-Za-z][A-Za-z\s]{0,49}$/,  // ✅ First Name (Alphabetic, max 50 characters)
            
            email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 
            phone: /^\+?\d{10,15}$/, 
            message: /^(?!\s+$)[^\s].{0,1999}$/, 
            subject: /^[A-Za-z][A-Za-z\s]{0,49}$/, 
            service: /^[A-Za-z][A-Za-z\s]{0,49}$/,
        };
        

        if (formFieldName) {
            isValid = regexes[formFieldName].test(formData[formFieldName])
            if (!isValid)
                document.querySelector(formFieldName !== 'message' ? `.contactuspg-form input[name=${formFieldName}]` : `.contactuspg-form textarea[name=${formFieldName}]`).classList.add('is-invalid')
            else
                document.querySelector(formFieldName !== 'message' ? `.contactuspg-form input[name=${formFieldName}]` : `.contactuspg-form textarea[name=${formFieldName}]`).classList.remove('is-invalid')
        } else {
            for (const key in regexes) {
                if (Object.prototype.hasOwnProperty.call(regexes, key)) {
                    const regex = regexes[key];
                    const fieldIsValid = regex.test(formData[key]);

                    // Update validity of the form
                    if (!fieldIsValid) isValid = false;

                    // Add or remove the "is-invalid" class
                    const selector = key !== 'message'
                        ? `.contactuspg-form input[name=${key}]`
                        : `.contactuspg-form textarea[name=${key}]`

                    const fieldElement = document.querySelector(selector)

                    if (fieldElement) {
                        if (!fieldIsValid)
                            fieldElement.classList.add('is-invalid')
                        else
                            fieldElement.classList.remove('is-invalid')
                    }
                }
            }

            // Return the overall validity
            return isValid;
        }
    }



    const handleSubmit = async e => {
        e.preventDefault();

        // Email & phone validation
        if (!validateFormFields())
            return;

        setLoading(true);

        await fetch("https://dsgnpackaging.com/php_mailer/popup.php", {
            method: 'POST',
            body: JSON.stringify(formData)
        })
            .then(r => r.json())
            .then(({ success, message }) => {
                document.querySelector('button[data-bs-dismiss]').click();
                setLoading(false);
                if (success)
                    navigate('/thank-you');
                else
                    Swal.fire('Error', message, 'error');
            });
    };

    // Handle form input changes
    const handleChange = e => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    return (
        <div className="modal fade" id="popupForm" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header border-0">
                        <h4 className="modal-title">Get a Quote</h4>
                        <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div className="contactuspg-form modal-body pt-0">
                        <form method='POST' onSubmit={handleSubmit}>
                            <div className="mb-3 input-group">
                                <span className="input-group-text"><FaUser /></span>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    id="name" 
                                    placeholder="John Doe" 
                                    name='name' 
                                    value={formData.name} 
                                    onChange={handleChange} 
                                    onKeyUp={() => validateFormFields('name')}
                                    required 
                                />
                                <div className="invalid-feedback">
                                                        Not allowed more than 50 characters and it must be alphabetic
                                                    </div>
                            </div>
                            <div className="mb-3 input-group">
                                <span className="input-group-text"><FaEnvelope /></span>
                                <input 
                                    type="email" 
                                    className="form-control" 
                                    id="email" 
                                    placeholder="example@test.com" 
                                    name='email' 
                                    value={formData.email} 
                                    onChange={handleChange} 
                                    onKeyUp={() => validateFormFields('email')}
                                    required 
                                />
                                <div className="invalid-feedback">
                                                Invalid Email address
                                            </div>
                            </div>
                            <div className="mb-3 input-group">
                                <span className="input-group-text"><FaPhone /></span>
                                <input 
                                    type="tel" 
                                    className="form-control" 
                                    id="phone" 
                                    placeholder="1234567890" 
                                    name='phone' 
                                    value={formData.phone} 
                                    onChange={handleChange} 
                                    onKeyUp={() => validateFormFields('phone')}
                                    required 
                                />
                                <div className="invalid-feedback">
                                                Invalid Phone number. Example: +19876543210
                                            </div>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="message" className="form-label">Message</label>
                                <div className="input-icon">
                                    <FaCommentAlt className="icon" />
                                    <textarea 
                                        className="form-control" 
                                        id="message" 
                                        placeholder="Your message..." 
                                        rows="5" 
                                        name='message' 
                                        onChange={handleChange} 
                                        onKeyUp={() => validateFormFields('message')} 
                                        value={formData.message} 
                                        required 
                                    />
                                     <div className="invalid-feedback">
                                                        Whitespaces are not allowed in beginning & message should not be more than 2000 characters.
                                                    </div>
                                </div>
                            </div>
                            <div className="d-grid mb-3">
                            <button type='submit' className='btn btn-custom' disabled={loading}>
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                                        <span role="status">Submitting...</span>
                                    </>
                                ) : 'Submit'}
                            </button>

                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PopupForm1;
