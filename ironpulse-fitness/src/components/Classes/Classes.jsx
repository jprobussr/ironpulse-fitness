import ClassCard from './ClassCard';
import './Classes.css';

const fitnessClasses = [
  {
    id: 1,
    name: 'Strength Training',
    description:
      'Build muscle, increase strength, and improve overall fitness.',
    level: 'All Levels',
    image: `${import.meta.env.BASE_URL}images/strength.png`,
    alt: 'Woman performing a seated dumbbell curl at IronPulse Fitness',
  },
  {
    id: 2,
    name: 'HIIT',
    description:
      'Burn calories and improve endurance with high-intensity interval training.',
    level: 'Intermediate',
    image: `${import.meta.env.BASE_URL}images/hiit.png`,
    alt: 'Man performing battle rope exercises at IronPulse Fitness',
  },
  {
    id: 3,
    name: 'Yoga',
    description: 'Improve flexibility, balance, and mental focus.',
    level: 'All Levels',
    image: `${import.meta.env.BASE_URL}images/yoga.png`,
    alt: 'Woman performing a cobra yoga pose on an exercise mat',
  },
  {
    id: 4,
    name: 'Cycling',
    description:
      'Boost cardiovascular endurance with energetic indoor cycling sessions.',
    level: 'All Levels',
    image: `${import.meta.env.BASE_URL}images/cycling.png`,
    alt: 'Man riding a stationary exercise bike at IronPulse Fitness',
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
