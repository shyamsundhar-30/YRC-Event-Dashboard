import Hero from '../components/Hero';
import About from '../components/About';
import Events from '../components/Events';
import UpcomingEvents from '../components/UpcomingEvents';
import Gallery from '../components/Gallery';
import Impact from '../components/Impact';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Events />
      <UpcomingEvents />
      <Gallery />
      <Impact />
      <Testimonials />
      <Contact />
    </main>
  );
}
