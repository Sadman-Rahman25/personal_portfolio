import { motion } from "motion/react";
import { projectLinks } from "../view/projectOrder";

const ProjectDetails = ({ title, description, subDescription, image, tags, href, liveHref, tagline, closeModal }) => {
  const links = projectLinks({ href, liveHref });
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center w-full h-full p-4 overflow-hidden backdrop-blur-sm"
      onClick={closeModal}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto border shadow-sm rounded-2xl bg-linear-to-l from-midnight to-navy border-white/10"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <button
          onClick={closeModal}
          aria-label="Close"
          className="absolute p-2 rounded-sm top-5 right-5 bg-midnight hover:bg-gray-500"
        >
          <img src="assets/close.svg" className="w-6 h-6" alt="" />
        </button>
        <img src={image} alt={title} className="w-full h-52 sm:h-64 object-cover rounded-t-2xl" />
        <div className="p-5">
          <h5 className="mb-2 text-2xl font-bold text-white">{title}</h5>
          {tagline && <p className="mb-3 text-sand">{tagline}</p>}
          <p className="mb-3 font-normal text-neutral-300">{description}</p>
          <ul className="mb-3 space-y-2 list-disc pl-5 text-neutral-400">
            {subDescription.map((subDesc) => (
              <li key={subDesc}>{subDesc}</li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) =>
                tag.path ? (
                  <img key={tag.id} src={tag.path} alt={tag.name} title={tag.name} className="rounded-lg size-10 hover-animation" />
                ) : (
                  <span key={tag.id} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-neutral-200">
                    {tag.name}
                  </span>
                )
              )}
            </div>
            {links.length > 0 && (
              <div className="flex flex-wrap gap-4">
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-sand hover-animation"
                  >
                    {link.label}
                    <img src="assets/arrow-up.svg" className="size-4" alt="" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetails;
