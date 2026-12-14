import { AppProvider, useApp } from './providers';
import { SceneRoot } from '../scene/SceneRoot';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Experience } from '../components/sections/Experience';
import { Skills } from '../components/sections/Skills';
import { Projects } from '../components/sections/Projects';
import { Resume } from '../components/sections/Resume';
import { Contact } from '../components/sections/Contact';
import { useScrollReveals } from '../animation/scrollController';

function Page() {
  const { t, motionOn } = useApp();
  useScrollReveals(motionOn);
  return (
    <>
      <a className="skip-link" href="#main">
        {t.skipToContent}
      </a>
      <SceneRoot />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Page />
    </AppProvider>
  );
}
