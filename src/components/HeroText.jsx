import { FlipWords } from './FlipWord';
import { motion } from 'motion/react';
import ViewSwitch from './ViewSwitch';
import { cvHrefByView, heroCopyByView } from '../constants';
import { useView } from '../view/ViewContext';

const variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 },
};

const cvButtonClass =
  'inline-flex h-11 items-center justify-center rounded-full bg-sand px-6 text-sm font-semibold text-primary shadow-lg transition-colors hover:bg-[#f3c57a] md:text-base';

const Actions = ({ className, stacked = false }) => {
  const { view } = useView();
  return (
    <motion.div
      className={`flex gap-3 ${stacked ? 'w-full max-w-xs flex-col items-stretch' : 'flex-wrap items-center'} ${className}`}
      variants={variants}
      initial="hidden"
      animate="visible"
      transition={{ delay: 2 }}
    >
      <ViewSwitch fullWidth={stacked} />
      <a href={cvHrefByView[view]} target="_blank" rel="noreferrer" className={cvButtonClass}>
        Download CV
      </a>
    </motion.div>
  );
};

const HeroText = () => {
  const { view } = useView();
  const copy = heroCopyByView[view];
  return (
    <div className='relative z-30 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text'>
      {/* Desktop View */}
      <div className='flex-col hidden md:flex c-space'>
        <motion.h1
          className='text-4xl font-medium'
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}>Hi, I&apos;m S.M. Sadman Rahman</motion.h1>
        <div className='flex flex-col items-start'>
          <motion.p
            key={`lead-${view}`}
            className='text-5xl font-medium text-neutral-300'
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
          >{copy.lead}</motion.p>
          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.5 }}>
            <FlipWords key={view} words={copy.words} className="font-black text-white text-8xl" />
          </motion.div>
          <motion.p
            key={`trail-${view}`}
            className='text-3xl font-medium text-neutral-300'
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}>{copy.trail}</motion.p>
          <Actions className='mt-8' />
        </div>
      </div>
      {/* Mobile View */}
      <div className='relative flex flex-col items-center px-4 hero-text-shadow md:hidden'>
        <div className='pointer-events-none absolute -inset-x-4 -top-24 -bottom-10 -z-10 bg-linear-to-b from-primary/75 via-primary/45 to-transparent' />
        <motion.p
          className='text-lg font-medium text-neutral-200'
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}>Hi, I&apos;m</motion.p>
        <motion.h1
          className='whitespace-nowrap text-[1.75rem] font-bold leading-tight min-[400px]:text-[2rem]'
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}>S.M. Sadman Rahman</motion.h1>
        <motion.p
          key={`lead-m-${view}`}
          className='mt-4 text-xl font-semibold text-neutral-300'
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}>{copy.lead}</motion.p>
        <motion.div
          className='flex h-14 w-full items-center justify-center'
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.5 }}>
          <FlipWords key={view} words={copy.words}
            className="block w-full whitespace-nowrap text-center font-black text-white text-[2rem] leading-tight min-[400px]:text-[2.25rem]" />
        </motion.div>
        <motion.p
          key={`trail-m-${view}`}
          className='text-base font-medium text-neutral-300'
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}>{copy.trail}</motion.p>
        <Actions stacked className='mt-7' />
      </div>
    </div>
  );
};

export default HeroText;
