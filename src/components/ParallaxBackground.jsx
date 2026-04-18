
import { motion, useScroll, useSpring, useTransform } from "motion/react";

const ParallaxBackground = () => {
    const {scrollYProgress} = useScroll();
    const x = useSpring(scrollYProgress, { damping: 50 });
    const mountain3Y = useTransform(scrollYProgress, [0,0.5], ["0%", "70%"]);
    const planetsX = useTransform(scrollYProgress, [0,0.5], ["0%", "-20%"]);
    const mountain2Y = useTransform(scrollYProgress, [0,0.5], ["0%", "30%"]);
    const mountain1Y = useTransform(scrollYProgress, [0,0.5], ["0%", "0%"]);
  return (
    <section className='pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 bg-black/40'>
        <div className='relative h-screen overflow-hidden'>
        {/* Background Sky */}
        <div
       className='absolute inset-0 w-full h-screen z-0'
         style={{
            backgroundImage: 'url(/assets/sky.jpg)',
            backgroundPosition: 'bottom',
            backgroundSize:'cover'
        }}/>
        {/* Background Mountains 3 */}
        <motion.div className='absolute inset-0 z-20'
        style={{
            backgroundImage: 'url(/assets/mountain-3.png)',
            backgroundPosition: 'bottom',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            y: mountain3Y
        }}/>
        {/* planet */}
        <motion.div className='absolute inset-0 z-10'
        style={{
            backgroundImage: 'url(/assets/planets.png)',
            backgroundPosition: 'bottom',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            x: planetsX
        }}/>
        {/* Background Mountains 2*/}
        <motion.div className='absolute inset-0 z-30'
        style={{
            backgroundImage: 'url(/assets/mountain-2.png)',
            backgroundPosition: 'bottom',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            y: mountain2Y
        }}/>
        {/* Background Mountains 1*/}
        <motion.div className='absolute inset-0 z-40'
        style={{
            backgroundImage: 'url(/assets/mountain-1.png)',
            backgroundPosition: 'bottom',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            y: mountain1Y
        }}/>
    </div>
    </section>
  );
};

export default ParallaxBackground;
