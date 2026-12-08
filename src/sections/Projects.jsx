import { useState } from "react";
import Project from "../components/Project";
import { orderedGroups } from "../view/projectOrder";
import { useView } from "../view/ViewContext";
import { motion, useMotionValue, useSpring } from "motion/react";
import { Particles } from "../components/Particles";
const Projects = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 10, stiffness: 50 });
  const springY = useSpring(y, { damping: 10, stiffness: 50 });
  const handleMouseMove = (e) => {
    x.set(e.clientX + 20);
    y.set(e.clientY + 20);
  };
  const [preview, setPreview] = useState(null);
  const { view } = useView();
  return (
    <section
      id="projects"
      onMouseMove={handleMouseMove}
      className="relative isolate overflow-hidden section-soft-edges c-space min-h-screen pt-20 md:pt-24 scroll-mt-24"
    >
      <Particles
        className="absolute inset-0 z-0 opacity-75"
        quantity={140}
        ease={70}
        size={1}
        color={"#d9e7ff"}
        refresh
      />
      <div className="relative z-10">
        <h2 className="text-heading">Selected Projects</h2>
        <div className="bg-linear-to-r from-transparent via-neutral-700 to-transparent mt-12 h-px w-full" />
        <div className="mt-8 space-y-10">
          {orderedGroups(view).map((section) => (
            <div key={section.id} className="space-y-3">
              <div className="inline-flex flex-col items-start w-fit">
                <h3 className="text-xl font-semibold text-[#f3c57a] md:text-2xl">
                  {section.title}
                </h3>
                <div className="mt-2 h-px w-full bg-linear-to-r from-[#f3c57a] via-mint to-transparent" />
              </div>
              <div className="space-y-4">
                {section.projects.map((project) => (
                  <Project key={project.id} {...project} setPreview={setPreview} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {preview && (
        <motion.img
          className="fixed top-0 left-0 z-50 object-cover h-56 rounded-lg shadow-lg pointer-events-none w-80"
          src={preview}
          style={{ x: springX, y: springY }}
        />
      )}
    </section>
  );
};

export default Projects;
