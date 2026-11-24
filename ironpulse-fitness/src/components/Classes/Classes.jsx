import ClassCard from './ClassCard';
import './Classes.css';

const fitnessClasses = [
  {
    id: 1,
    name: 'Strength Training',
    description:
      'Build muscle, increase strength, and improve overall fitness.',
    level: 'All Levels',
    image: '/images/strength.jpg',
    alt: 'Person lifting dumbbells in a gym',
  },
  {
    id: 2,
    name: 'HIIT',
    description:
      'Burn calories and improve endurance with high-intensity interval training.',
    level: 'Intermediate',
    image: '/images/hiit.jpg',
    alt: 'Group participating in a high-intensity workout',
  },
  {
    id: 3,
    name: 'Yoga',
    description: 'Improve flexibility, balance, and mental focus.',
    level: 'All Levels',
    image: '/images/yoga.jpg',
    alt: 'Person practicing yoga on a mat',
  },
  {
    id: 4,
    name: 'Cycling',
    description:
      'Boost cardiovascular endurance with energetic indoor cycling sessions.',
    level: 'All Levels',
    image: '/images/cycling.jpg',
    alt: 'People riding stationary bikes in a cycling studio',
  },
];

const Classes = () => {
  return (
    <section id="classes" className="classes">
      <h2 className="classes__title">Our Fitness Classes</h2>
      <p className="classes__description">
        Find the perfect workout to match your goals and fitness level.
      </p>

      <div className="classes__grid">
        {fitnessClasses.map((fitnessClass) => (
          <ClassCard
            key={fitnessClass.id}
            name={fitnessClass.name}
            description={fitnessClass.description}
            level={fitnessClass.level}
            image={fitnessClass.image}
            alt={fitnessClass.alt}
          />
        ))}
      </div>
    </section>
  );
};

export default Classes;
