import './Footer.css';
import { Dumbbell, MapPin, Phone, Mail } from 'lucide-react';

const quickLinks = [
  { id: 1, label: 'Home', href: '#home' },
  { id: 2, label: 'Memberships', href: '#memberships' },
  { id: 3, label: 'Classes', href: '#classes' },
  { id: 4, label: 'Trainers', href: '#trainers' },
  { id: 5, label: 'Contact', href: '#contact' },
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <Dumbbell className="footer__logo-icon" aria-hidden="true" />
              <span className="footer__logo-text">IRONPULSE</span>
            </div>
            <p className="footer__description">
              Empowering individuals to build strength, improve their health,
              and achieve their fitness goals in a supportive community.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <h2 className="footer__heading">Quick Links</h2>
            <ul className="footer__list">
              {quickLinks.map((link) => {
                const { id, label, href } = link;
                return (
                  <li key={id} className="footer__item">
                    <a href={href} className="footer__link">
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="footer__contact">
            <h2 className="footer__heading">Contact Us</h2>
            <address className="footer__address">
              <ul className="footer__list">
                <li className="footer__contact-item">
                  <MapPin className="footer__contact-icon" aria-hidden="true" />
                  <span>100 IronPulse Way, Murray, KY</span>
                </li>
                <li className="footer__contact-item">
                  <Phone className="footer__contact-icon" aria-hidden="true" />
                  <a href="tel:+12705550142" className="footer__link">
                    (270) 555-0142
                  </a>
                </li>
                <li className="footer__contact-item">
                  <Mail className="footer__contact-icon" aria-hidden="true" />

                  <a
                    href="mailto:hello@ironpulse.example"
                    className="footer__link"
                  >
                    hello@ironpulse.example
                  </a>
                </li>
              </ul>
            </address>
          </div>
        </div>
        <div className="footer__bottom"></div>
      </div>
    </footer>
  );
};

export default Footer;
