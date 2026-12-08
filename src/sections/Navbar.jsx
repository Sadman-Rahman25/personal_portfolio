import { useState } from "react";
import { motion } from "motion/react";
import { sectionOrderByView } from "../constants";
import { useView } from "../view/ViewContext";
import ViewSwitch from "../components/ViewSwitch";

const LABELS = {
  about: "About",
  research: "Research",
  projects: "Projects",
  experience: "Experience",
  coursework: "Coursework",
  contact: "Contact",
};

function Navigation({ onNavigate }) {
  const { view } = useView();
  const links = sectionOrderByView[view].filter((id) => LABELS[id]);
  return (
    <ul className="nav-ul">
      {links.map((id) => (
        <li key={id} className="nav-li">
          <a
            className="text-xl font-bold transition-colors text-neutral-400 hover:text-white md:text-base lg:text-lg"
            href={`#${id}`}
            onClick={onNavigate}
          >
            {LABELS[id]}
          </a>
        </li>
      ))}
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleNavigate = () => setIsOpen(false);

  return (
    <div className="fixed inset-x-0 z-100 w-full bg-primary/80 backdrop-blur-lg">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-2 md:py-0">
          <a
            href="#home"
            onClick={handleNavigate}
            className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
          >
            S.M. Sadman Rahman
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
            aria-expanded={isOpen}
            className="flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none md:hidden"
          >
            <img src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"} alt="" className="h-6 w-6" />
          </button>
          <nav className="hidden md:flex">
            <Navigation onNavigate={handleNavigate} />
          </nav>
        </div>
      </div>
      {isOpen && (
        <motion.div
          className="block overflow-hidden bg-primary/95 text-center md:hidden"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ maxHeight: "100vh" }}
          transition={{ duration: 0.4 }}
        >
          <nav className="pb-5">
            <Navigation onNavigate={handleNavigate} />
            <ViewSwitch className="mx-auto mt-3" />
          </nav>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;
