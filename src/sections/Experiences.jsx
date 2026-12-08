import { experiences } from '../constants';
import { Particles } from '../components/Particles';
import { useView } from '../view/ViewContext';

const Experiences = () => {
  const { view } = useView();
  return (
  <section
    id="experience"
    className="relative isolate overflow-hidden section-soft-edges c-space pt-20 pb-24 md:pt-24 scroll-mt-24"
  >
    <Particles className="absolute inset-0 z-0 opacity-70" quantity={120} ease={70} size={1} color={'#d9e7ff'} refresh />
    <div className="relative z-10">
      <h2 className="text-heading">Experience</h2>
      <div className="bg-linear-to-r from-transparent via-neutral-700 to-transparent mt-12 h-px w-full" />
      <div className="mt-8 space-y-6">
        {experiences.map((item) => (
          <article key={item.title} className="relative border-l border-white/15 pl-6 md:pl-8">
            <span className="absolute -left-[7px] top-2 size-3.5 rounded-full bg-mint shadow-[0_0_12px_rgba(87,219,150,0.6)]" />
            <p className="text-sm font-medium text-sand">{item.date}</p>
            <h3 className="mt-1 text-2xl text-white">{item.title}</h3>
            <p className="mt-1 text-sm text-neutral-400 md:text-base">{item.job}</p>
            <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 text-sm leading-relaxed text-neutral-300 list-disc pl-5 md:grid-cols-2 md:text-base">
              {item.contentsByView[view].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
  );
};

export default Experiences;
