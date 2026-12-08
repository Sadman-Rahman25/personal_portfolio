import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Research from './sections/Research';
import Projects from './sections/Projects';
import Experiences from './sections/Experiences';
import CourseWork from './sections/CourseWork';
import ExtraCarricular from './sections/ExtraCarricular';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import { sectionOrderByView } from './constants';
import { ViewProvider, useView } from './view/ViewContext';

const SECTIONS = {
  home: Hero,
  about: About,
  research: Research,
  projects: Projects,
  experience: Experiences,
  coursework: CourseWork,
  extracurricular: ExtraCarricular,
  contact: Contact,
};

const Sections = () => {
  const { view } = useView();
  return sectionOrderByView[view].map((id) => {
    const Section = SECTIONS[id];
    return <Section key={id} />;
  });
};

const App = () => (
  <ViewProvider>
    <div className="w-full overflow-x-hidden">
      <Navbar />
      <Sections />
      <Footer />
    </div>
  </ViewProvider>
);

export default App;
