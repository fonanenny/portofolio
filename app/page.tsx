import Navbar from './components/navbar';
import Hero from './components/hero';
import Stats from './components/stats';
import Skills from './components/skills';
import Comparison from './components/comparison';
import Experience from './components/experience';
import Projects from './components/projects';
import Testimonials from './components/testimonials';
import Faq from './components/faq';
import Contact from './components/contact';
import Footer from './components/footer';

export default function Home() {
  return (
    <main className='min-h-screen bg-base-black'>
      <Navbar />
      <Hero />
      <Stats />
      <Skills />
      <Comparison />
      <Experience />
      <Projects />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
