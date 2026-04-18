import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense } from 'react';
import { useMediaQuery } from 'react-responsive';
import HeroText from '../components/HeroText'
import ParallaxBackground from '../components/ParallaxBackground';
import { Astronaut } from '../components/Astronaut';
import { Float,  OrbitControls } from '@react-three/drei';
import { easing } from 'maath';
import Loader from '../components/Loader';
const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  return (
    <section id='home' className='relative section-soft-edges flex min-h-screen scroll-mt-24 items-start justify-center overflow-hidden md:items-start md:justify-start'>
        <HeroText />
        <ParallaxBackground />
        <figure className='absolute inset-y-0 left-1/2 z-20 w-screen -translate-x-1/2' style={{ height: '100vh' }}>
          <Canvas gl={{ alpha: true }} camera={{ position: [0, 1, 3] }}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[2, 2, 3]} intensity={1.2} />
            <Suspense fallback={<Loader />}>
              <Float>
                <Astronaut
                  scale={isMobile ? 0.23 : 0.3}
                  position={isMobile ? [0, -1.5, 0] : [1.3, -1, 0]}
                />
              </Float>
            </Suspense>
            <OrbitControls enablePan={false} enableZoom={false} />
              <Rig />
          </Canvas>
        </figure>
    </section>
  );
};
function Rig() {
  return useFrame((state, delta) => {
    easing.damp3(state.camera.position, [state.mouse.x/10, 1+state.mouse.y/10, 3], 0.5, delta);
  });
}
export default Hero;
