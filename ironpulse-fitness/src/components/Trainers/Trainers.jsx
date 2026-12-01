import './Trainers.jsx';
import './Trainers.css';
import TrainerCard from './TrainerCard.jsx';

const trainers = [
  {
    id: 1,
    name: 'Marcus Bennett',
    specialty: 'Strength & Conditioning',
    bio: 'Marcus helps members build strength, improve athletic performance, and develop sustainable training habits through personalized fitness programs.',
    certifications: ['NASM-CPT', 'NSCA-CSCS'],
    image: `${import.meta.env.BASE_URL}images/trainer-1.png`,
    alt: 'Marcus Bennett wearing an IronPulse Fitness shirt inside the gym.',
  },
  {
    id: 2,
    name: 'Avery Mitchell',
    specialty: 'HIIT & Functional Fitness',
    bio: 'Avery specializes in high-energy workouts that improve endurance, cardiovascular health, and functional movement while helping members reach their fitness goals.',
    certifications: ['ACE-CPT', 'NASM-PES'],
    image: `${import.meta.env.BASE_URL}images/trainer-2.png`,
    alt: 'Avery Mitchell wearing IronPulse Fitness athletic apparel inside the gym.',
  },
  {
    id: 3,
    name: 'Sophia Reynolds',
    specialty: 'Yoga & Mobility',
    bio: 'Sophia combines mindful movement, flexibility training, and mobility exercises to help members improve balance, reduce tension, and move with confidence.',
    certifications: ['RYT-200', 'NASM-CES'],
    image: `${import.meta.env.BASE_URL}images/trainer-3.png`,
    alt: 'Sophia Reynolds wearing IronPulse Fitness athletic apparel in the training studio.',
  },
  {
    id: 4,
    name: 'John Probus',
    specialty: 'Personal Training & Fitness Coaching',
    bio: 'John focuses on helping members develop discipline, build functional strength, and establish sustainable fitness routines through supportive and goal-oriented coaching.',
    certifications: ['NASM-CPT', 'ACE-CPT'],
    image: `${import.meta.env.BASE_URL}images/trainer-4.png`,
    alt: 'John Probus wearing an IronPulse Fitness shirt inside the gym.',
  },
];

const Trainers = () => {
  return (
    <section
      id="trainers"
      className="trainers"
      aria-labelledby="trainers-title"
    >
      <h2 className="trainers__title" id="trainers-title">
        Meet Our Trainers
      </h2>
      <p className="trainers__description">
        Our expert trainers are dedicated to helping you build strength, improve
        performance, and achieve your fitness goals.
      </p>

      <div className="trainers__grid">
        {trainers.map((trainer) => {
          return (
            <TrainerCard
              key={trainer.id}
              name={trainer.name}
              specialty={trainer.specialty}
              bio={trainer.bio}
              certifications={trainer.certifications}
              image={trainer.image}
              alt={trainer.alt}
            />
          );
        })}
      </div>
    </section>
  );
};

export default Trainers;
