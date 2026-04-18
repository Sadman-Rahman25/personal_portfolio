import { useState } from "react";
import { motion } from "motion/react";

function Navigation({ onNavigate }) {
  return (
    <ul className='nav-ul'>
        <li className="nav-li">
            <a
                className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
                href="#home"
                onClick={onNavigate}
            >
                Home
            </a>
        </li>
        <li className="nav-li">
            <a
                className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
                href="#about"
                onClick={onNavigate}
            >
                About
            </a>
        </li>
        <li className="nav-li">
            <a
                className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
                href="#projects"
                onClick={onNavigate}
            >
                Projects
            </a>
        </li>
        <li className="nav-li">
            <a
                className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
                href="#coursework"
                onClick={onNavigate}
            >
                Coursework
            </a>
        </li>
        <li className="nav-li">
            <a
                className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
                href="#contact"
                onClick={onNavigate}
            >
                Contact
            </a>
        </li>
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

    const handleNavigate = () => {
        setIsOpen(false);
    };

  return (
<div className="fixed inset-x-0 z-100 w-full bg-primary/80 backdrop-blur-lg">
    <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-2 sm:py-0">
            <a 
                        href="#home"
                        onClick={handleNavigate}
            className="text-xl font-bold transition-colors text-neutral-400 hover:text-white">
                S.M. Sadman Rahman
            </a>
            <button onClick={() => setIsOpen(!isOpen)}
                className="flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden">
                <img src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"} alt="Menu toggle" className="h-6 w-6" />
            </button>
            <nav className="hidden sm:flex">
                <Navigation onNavigate={handleNavigate} />
            </nav>
            </div>
        </div>
        {isOpen && (
        <motion.div className="block overflow-hidden bg-primary/95 text-center sm:hidden"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        style={{ maxHeight: "100vh"}}
        transition={{ duration: 1 }}>
            <nav className="pb-5">
                <Navigation onNavigate={handleNavigate} />
            </nav>
        </motion.div>
        )}
</div>
  );
};

export default Navbar;