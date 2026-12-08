import React, { useState } from "react";
import ProjectDetails from "./ProjectDetails";

const Project = ({
  title,
  description,
  subDescription,
  href,
  liveHref,
  tagline,
  image,
  tags,
  setPreview,
}) => {
  const [isHidden, setIsHidden] = useState(false);
  return (
    <>
      <div
        className="flex-wrap items-center justify-between py-6 space-y-4 sm:flex sm:py-10 sm:space-y-0"
        onMouseEnter={() => setPreview(image)}
        onMouseLeave={() => setPreview(null)}
      >
        <div>
          <p className="text-xl leading-snug sm:text-2xl">
            {title}
            {liveHref && (
              <span className="ml-3 align-middle rounded-full bg-mint/15 px-2.5 py-0.5 text-xs font-medium text-mint">
                Live demo
              </span>
            )}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1 mt-2 text-sand">
            {tags.map((tag) => (
              <span key={tag.id}>{tag.name}</span>
            ))}
          </div>
        </div>
        <button
          onClick={() => setIsHidden(true)}
          className="flex w-fit items-center gap-1 cursor-pointer hover-animation max-sm:h-10 max-sm:rounded-full max-sm:border max-sm:border-white/20 max-sm:px-4 max-sm:text-sm"
        >
          Read More
          <img src="assets/arrow-right.svg" className="w-5" alt="" />
        </button>
      </div>
      <div className="bg-linear-to-r from-transparent via-neutral-700 to-transparent h-px w-full" />
      {isHidden && (
        <ProjectDetails
          title={title}
          description={description}
          subDescription={subDescription}
          image={image}
          tags={tags}
          href={href}
          liveHref={liveHref}
          tagline={tagline}
          closeModal={() => setIsHidden(false)}
        />
      )}
    </>
  );
};

export default Project;
