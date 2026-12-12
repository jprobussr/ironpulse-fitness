import './ContactForm.css';
import { useState } from 'react';

const ContactForm = () => {
  const [feedback, setFeedback] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevFormData) => {
      return {
        ...prevFormData,
        [name]: value,
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.fullName.trim() === '' || formData.message.trim() === '') {
      setFeedback('Please enter a valid name and message.');
      return;
    }

    setFeedback(
      'Thank you! Your message passed validation. This is a demo form',
    );

    setFormData({
      fullName: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <section className="contact-form" aria-labelledby="contact-form-title">
      <h3 className="contact-form__title" id="contact-form-title">
        Send Us a Message
      </h3>
      <form onSubmit={handleSubmit} className="contact-form__form">
        <div className="contact-form__group">
          <label htmlFor="full-name" className="contact-form__label">
            Full Name
          </label>
          <input
            type="text"
            id="full-name"
            name="fullName"
            className="contact-form__input"
            value={formData.fullName}
            onChange={handleChange}
            autoComplete="name"
            placeholder="Enter your full name"
            required
          />
        </div>
        <div className="contact-form__group">
          <label htmlFor="email" className="contact-form__label">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="contact-form__input"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            autoComplete="email"
            required
          />
        </div>
        <div className="contact-form__group">
          <label htmlFor="subject" className="contact-form__label">
            Subject
          </label>

          <select
            id="subject"
            name="subject"
            className="contact-form__select"
            value={formData.subject}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select a subject
            </option>
            <option value="membership">Membership Inquiry</option>
            <option value="classes">Fitness Classes</option>
            <option value="training">Personal Training</option>
            <option value="general">General Inquiry</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="contact-form__group">
          <label htmlFor="message" className="contact-form__label">
            Message
          </label>
          <textarea
            name="message"
            id="message"
            className="contact-form__textarea"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            required
            placeholder="How can we help you?"
          ></textarea>
        </div>

        <button className="contact-form__button" type="submit">
          Send Message
        </button>

        <p className="contact-form__feedback" role="status">
          {feedback}
        </p>
      </form>
    </section>
  );
};

export default ContactForm;
