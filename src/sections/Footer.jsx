import { mySocials } from "../constants";

const Footer = () => {
  return (
    <section className="pb-3 text-sm text-neutral-400 c-space">
      <div className="mb-4 bg-linear-to-r from-transparent via-neutral-700 to-transparent h-px w-full" />
      <div className="flex flex-col items-center gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-2 md:flex-1 md:justify-start">
          <p>Terms & Conditions</p>
          <p>|</p>
          <p>Privacy Policy</p>
        </div>
        <div className="flex items-center justify-center gap-3 md:flex-1">
          {mySocials.map((social, index) => (
            <a href={social.href} key={index} aria-label={social.name} target="_blank" rel="noreferrer">
              <img src={social.icon} className="h-5 w-5" alt={social.name} />
            </a>
          ))}
        </div>
        <p className="text-center md:flex-1 md:text-right">© 2026 Sadman. All rights reserved.</p>
      </div>
    </section>
  );
};

export default Footer;
