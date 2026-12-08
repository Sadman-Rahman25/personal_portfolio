import { twMerge } from "tailwind-merge";
import Marque from "../components/Marque";
import { reviews } from "../constants";
import { Particles } from "../components/Particles";
import { useMemo, useState } from "react";

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const getInitials = (name = "", username = "") => {
  const cleanName = String(name || "").trim();
  const nameTokens = cleanName.match(/[A-Za-z0-9]+/g) || [];
  const fromName = nameTokens
    .slice(0, 2)
    .map((token) => token.charAt(0).toUpperCase())
    .join("");

  if (fromName) return fromName;

  const cleanUsername = String(username || "").replace(/^@+/, "").trim();
  const fromUsername = cleanUsername.slice(0, 2).toUpperCase();

  return fromUsername || "NA";
};

const getInitialsPalette = (seedText = "NA") => {
  const normalizedSeed = String(seedText || "NA").trim().toUpperCase();

  const paletteOverrides = {
    BL: ["#60a5fa", "#1d4ed8", "#ffffff"],
    BA: ["#818cf8", "#4338ca", "#ffffff"],
  };

  const palettes = [
    ["#38bdf8", "#2563eb", "#ffffff"],
    ["#2dd4bf", "#0f766e", "#ffffff"],
    ["#f97316", "#ea580c", "#ffffff"],
    ["#fb7185", "#e11d48", "#ffffff"],
    ["#a78bfa", "#7c3aed", "#ffffff"],
    ["#22d3ee", "#0e7490", "#ffffff"],
    ["#f59e0b", "#b45309", "#ffffff"],
    ["#4ade80", "#15803d", "#ffffff"],
  ];

  const hash = Array.from(normalizedSeed).reduce(
    (acc, char) => acc + char.charCodeAt(0),
    0
  );
  const [start, end, text] =
    paletteOverrides[normalizedSeed] || palettes[hash % palettes.length];

  return {
    background: `linear-gradient(135deg, ${start}, ${end})`,
    color: text,
    boxShadow: `0 0 0 1px ${start}66 inset, 0 4px 10px ${end}33`,
    textShadow: "0 1px 2px rgba(0,0,0,0.35)",
  };
};

const ReviewCard = ({ img, initials: customInitials, name, username, body }) => {
  const [imageFailed, setImageFailed] = useState(false);

  const initials = useMemo(() => {
    const cleanedInitials = String(customInitials || "").trim().toUpperCase();
    if (cleanedInitials) return cleanedInitials;

    return getInitials(name, username);
  }, [customInitials, name, username]);

  const initialsStyle = useMemo(() => getInitialsPalette(initials), [initials]);

  const normalizedImg = typeof img === "string" ? img.trim() : "";
  const isImagePath = /^(https?:\/\/|\/)/.test(normalizedImg);
  const isValidImageSource =
    isImagePath &&
    normalizedImg.length > 0 &&
    normalizedImg !== "undefined" &&
    normalizedImg !== "null";

  const shouldShowImage = isValidImageSource && !imageFailed;

  return (
    <figure
      className={twMerge(
        "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4 border-gray-50/10 bg-linear-to-r bg-indigo to-storm hover:bg-royal hover-animation"
      )}
    >
      <div className="flex flex-row items-start gap-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full">
          {shouldShowImage ? (
            <img
              className="h-full w-full object-cover bg-white/10"
              width="32"
              height="32"
              alt={`${name} avatar`}
              src={normalizedImg}
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center rounded-full text-[10px] font-bold leading-none tracking-normal"
              style={initialsStyle}
            >
              {initials}
            </div>
          )}
        </div>
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-center text-sm">{body}</blockquote>
    </figure>
  );
};

export default function ExtraCarricular() {
  return (
    <section id="extracurricular" className="relative isolate overflow-hidden section-soft-edges items-start min-h-screen pt-20 md:pt-30">
      <Particles
        className="absolute inset-0 z-0 opacity-75"
        quantity={140}
        ease={70}
        size={1}
        color={"#d9e7ff"}
        refresh
      />
      <div className="relative z-10 c-space">
        <h2 className="text-heading">ExtraCurricular Activities</h2>
      </div>
      <div className="relative left-1/2 z-10 mt-12 flex w-screen -translate-x-1/2 flex-col items-center justify-center overflow-hidden">
          <Marque pauseOnHover className="[--duration:20s]">
            {firstRow.map((review, index) => (
              <ReviewCard key={`${review.username}-${review.name}-${index}`} {...review} />
            ))}
          </Marque>
          <Marque reverse pauseOnHover className="[--duration:20s]">
            {secondRow.map((review, index) => (
              <ReviewCard key={`${review.username}-${review.name}-${index}`} {...review} />
            ))}
          </Marque>
      </div>
    </section>
  );
}
