import './ContactForm.css';

const ContactForm = () => {
  return (
    <section className="contact-form" aria-labelledby="contact-form-title">
      <h3 className="contact-form__title" id="contact-form-title">
        Send Us a Message
      </h3>
      <form className="contact-form__form">
        <div className="contact-form__group">
          <label htmlFor="full-name" className="contact-form__label">
            Full Name
          </label>
          <input
            type="text"
            id="full-name"
            name="fullName"
            className="contact-form__input"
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
            defaultValue=""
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
            rows={5}
            required
            placeholder="How can we help you?"
          ></textarea>
        </div>

        <button className="contact-form__button" type="submit">
          Send Message
        </button>
      </form>
    </section>
  );
};

export default ContactForm;
