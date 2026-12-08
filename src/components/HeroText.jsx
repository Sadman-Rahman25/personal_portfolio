import { FlipWords } from './FlipWord';
import { motion } from 'motion/react';
import ViewSwitch from './ViewSwitch';
import { cvHrefByView, heroCopyByView } from '../constants';
import { useView } from '../view/ViewContext';

const variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 },
};

const Actions = ({ className }) => {
  const { view } = useView();
  return (
  <motion.div
    className={`flex flex-wrap items-center gap-3 ${className}`}
    variants={variants}
    initial="hidden"
    animate="visible"
    transition={{ delay: 2 }}
  >
    <ViewSwitch />
    <a
      href={cvHrefByView[view]}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-sand px-5 py-2 text-sm font-semibold text-primary shadow-lg transition-colors hover:bg-[#f3c57a] md:text-base"
    >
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
      <div className='flex flex-col space-y-6 md:hidden'>
        <motion.p
          className='text-4xl font-medium'
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}>Hi, I&apos;m S.M. Sadman Rahman</motion.p>
        <div className='flex flex-col items-center px-4'>
          <motion.p
            key={`lead-m-${view}`}
            className='text-4xl font-black text-neutral-300'
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}>{copy.lead}</motion.p>
          <motion.div
            className='w-full text-center'
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.5 }}>
            <FlipWords key={view} words={copy.words}
              className="block w-full text-center font-black text-white text-4xl leading-tight" />
          </motion.div>
          <motion.p
            key={`trail-m-${view}`}
            className='text-center text-2xl font-semibold text-neutral-300'
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}>{copy.trail}</motion.p>
          <Actions className='mt-6 justify-center' />
        </div>
      </div>
    </div>
  );
};

export default HeroText;
