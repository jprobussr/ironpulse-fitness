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
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ContactInfo;
