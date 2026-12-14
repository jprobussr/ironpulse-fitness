import Classes from './components/Classes/Classes.jsx';
import Contact from './components/Contact/Contact.jsx';
import Footer from './components/Contact/Footer.jsx';
import Hero from './components/Hero.jsx';
import Memberships from './components/Memberships/Memberships.jsx';

import Navbar2 from './components/Navbar2.jsx';
import Trainers from './components/Trainers/Trainers.jsx';

const App = () => {
  return (
    <>
      <Navbar2 />
      <main>
        <Hero />
        <Memberships />
        <Classes />
        <Trainers />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
