import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Activities from './components/Activities';
import VolunteerForm from './components/VolunteerForm';
import Gallery from './components/Gallery';
import Impact from './components/Impact';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <Hero />
      <About />
      <Activities />
      <VolunteerForm />
      <Gallery />
      <Impact />
      <Contact />
      <Footer />
    </div>
  );
}
