import "./ClassCard.css";

const ClassCard = ({ name, description, level, image, alt }) => {
  return (
    <article className="classes__card">
      <img className="classes__image" src={image} alt={alt} />
      <div className="classes__content">
        <h3 className="classes__card-title">{name}</h3>
        <p className="classes__card-description">{description}</p>
        <span className="classes__level">{level}</span>
      </div>
    </article>
  );
};

export default ClassCard;
