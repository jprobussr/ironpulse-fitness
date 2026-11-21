import "./ClassCard.css";

const ClassCard = ({ name, description, level, image, alt }) => {
  return (
    <article className="classes__card">
      <img src={image} alt={alt} />
      <h3>{name}</h3>
      <p>{description}</p>
      <span>{level}</span>
    </article>
  );
};

export default ClassCard;
