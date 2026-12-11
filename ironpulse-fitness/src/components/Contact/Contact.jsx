import './Contact.css';
import ContactForm from './ContactForm.jsx';
import ContactInfo from './ContactInfo.jsx';

const Contact = () => {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__container">
        <h2 className="contact__title" id="contact-title">
          Get In Touch
        </h2>
        <p className="contact__description">
          Have questions about memberships, classes, or personal training? We'd
          love to hear from you. Connect with our team and take the next step
          toward your fitness goals.
        </p>
        <div className="contact__grid">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
