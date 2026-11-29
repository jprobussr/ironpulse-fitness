import './TrainerCard.css';

const TrainerCard = ({ name, specialty, bio, certifications, image, alt }) => {
  return (
    <article className="trainer-card">
      <img
        className="trainer-card__image"
        src={image}
        alt={alt}
        loading="lazy"
      />
      <div className="trainer-card__content">
        <h3 className="trainer-card__name">{name}</h3>
        <p className="trainer-card__specialty">{specialty}</p>
        <p className="trainer-card__bio">{bio}</p>

        <h4 className="trainer-card__certifications-title">Certifications</h4>
        <ul className="trainer-card__certifications">
          {certifications.map((certification) => {
            return (
              <li key={certification} className="trainer-card__certification">
                {certification}
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
};

export default TrainerCard;
