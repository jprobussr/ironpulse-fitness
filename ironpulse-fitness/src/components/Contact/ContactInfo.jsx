import './ContactInfo.css';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const contactDetails = [
  {
    id: 1,
    icon: MapPin,
    label: 'Visit Us',
    value: '100 IronPulse Way, Murray, KY',
  },
  {
    id: 2,
    icon: Phone,
    label: 'Call Us',
    value: '(270) 555-0142',
  },
  {
    id: 3,
    icon: Mail,
    label: 'Email Us',
    value: 'hello@ironpulse.example',
  },
];

const businessHours = [
  {
    id: 1,
    days: 'Monday - Friday',
    hours: '5 AM - 10 PM',
  },
  {
    id: 2,
    days: 'Saturday',
    hours: '7 AM - 8 PM',
  },
  {
    id: 3,
    days: 'Sunday',
    hours: '8 AM - 6 PM',
  },
];

const ContactInfo = () => {
  return (
    <div className="contact-info">
      <h3 className="contact-info__title">Contact Information</h3>

      <ul className="contact-info__list">
        {contactDetails.map((contact) => {
          const { id, icon: Icon, label, value } = contact;
          return (
            <li key={id} className="contact-info__item">
              <Icon className="contact-info__icon" aria-hidden="true" />
              <div className="contact-info__content">
                <p className="contact-info__label">{label}</p>
                <p className="contact-info__value">{value}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="contact-info__hours">
        <div className="contact-info__hours-header">
          <Clock className="contact-info__hours-icon" aria-hidden="true" />
          <h4 className="contact-info__hours-title">Business Hours</h4>
        </div>

        <ul className="contact-info__hours-list">
          {businessHours.map((schedule) => {
            const { id, days, hours } = schedule;
            return (
              <li key={id} className="contact-info__hours-item">
                <span className="contact-info__hours-days">{days}</span>
                <span className="contact-info__hours-time">{hours}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default ContactInfo;
