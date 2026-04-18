import React, { useRef } from 'react'
import Card from '../components/Card';
import { Globe } from '../components/globe';
import { Frameworks } from '../components/Frameworks';
import { Particles } from '../components/Particles';
const About = () => {
    const grid2Container= useRef();
    const grid5Container = useRef();
    const techStackGroups = [
        {
            title: 'Languages',
            items: 'Python, JavaScript, C++, Assembly',
        },
        {
            title: 'AI & ML',
            items: 'PyTorch, TensorFlow, Keras, Scikit-learn',
        },
        {
            title: 'Web & APIs',
            items: 'React, MERN, Flask, REST API Development',
        },
        {
            title: 'Data & Databases',
            items: 'Pandas, SQL, MySQL, MongoDB',
        },
        {
            title: 'Developer Tools',
            items: 'Git, Web Scraping, Excel, Quartus, Power BI',
        },
        {
            title: 'Systems & Hardware',
            items: 'OpenGL, Cisco Packet Tracer, LTSpice, Raspberry Pi',
        },
    ];
    const interests = [
        'Data Analysis',
        'Generative AI',
        'Vision-Language Models',
        'Playing Instruments',
        'Cooking',
        'Watching Series',
    ];
        return <section id='about' className='relative isolate overflow-hidden c-space section-spacing pb-10 md:pb-16 scroll-mt-24'>
        <Particles
            className='absolute inset-0 z-0 opacity-75'
            quantity={140}
            ease={70}
            size={1}
            color={'#d9e7ff'}
            refresh
        />
        <div className='relative z-10'>
        <h2 className='text-heading'>About Me</h2>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12'>
        {/* Grid 1 */}
        <div className='relative flex items-end grid-default-color grid-1'>
            <img src='assets/coding-pov.png'
             className='absolute scale-1.75 -right-20 -top-4 md:scale-[3] md:left-1/2 md:inset-y-10 lg:scale-[2.5]'/>
            <div className='z-10'>
                <p className='headtext'> Hi I'm S.M. Sadman Rahman</p>
                <p className='subheadtext'>Computer Science student at BRAC University with a strong interest in Data Analytics, Machine Learning and Artificial Intelligence.

                    I enjoy analyzing complex datasets, building intelligent systems, and developing software that solves real-world problems. My work includes projects in computer vision, game development, VLSI systems, and full-stack web development.

                    Currently, I am exploring research opportunities in AI-driven healthcare, livestock disease detection, and data-driven systems.</p>
            </div>
            <div className='absolute inset-x-0 bottom-4 h-1/2 pointer-events-none sm:h-1/3 bg-linear-to-t from-indigo'></div>
        </div>
        {/* Grid 2 */}
        <div className='grid-data-color grid-2'>
            <div ref= {grid2Container} className='flex items-center justify-center w-full h-full'>
            <p className='flex items-end text-5xl text-gray-500'>
                Data Analysis
            </p>
            <Card style={{rotate: '75deg', top:'30%', left:'20%'}}text='Pandas' containerRef= {grid2Container}/>
            <Card style={{rotate: '-30deg', top:'60%', left:'45%'}}text='SQL' containerRef= {grid2Container}/>
            <Card style={{rotate: '90deg', bottom:'30%', left:'70%'}}text='Power-BI' containerRef= {grid2Container}/>
            <Card style={{rotate: '45deg', top:'55%', left:'0%'}}text='Excel' containerRef= {grid2Container}/>
            <Card style={{rotate: '20deg', top:'10%', left:'40%'}}text='Tableau' containerRef= {grid2Container}/>
            <Card style={{rotate: '30deg', top:'70%', left:'70%'}}containerRef= {grid2Container}
            image='assets/logos/tensorflow.png'/>
            <Card style={{rotate: '-45deg', top:'70%', left:'25%'}} containerRef= {grid2Container}
            image='assets/logos/python.png'/>
            <Card style={{rotate: '-45deg', top:'5%', left:'10%'}} containerRef= {grid2Container}
            image='assets/logos/excel.png'/>
            </div>
        </div>
        {/* Grid 3 */}
        <div className='grid-black-color grid-3'>
            <div className='relative z-20 flex h-full w-full flex-col justify-start gap-3 pb-2 md:justify-between md:gap-2 md:pb-4'>
                <div>
                    <p className='text-lg font-semibold tracking-tight text-white md:text-xl'>Education</p>
                    <p className='mt-1 text-xs text-neutral-400 md:text-sm'>Academic journey</p>
                </div>

                <div className='space-y-2 pr-18 sm:pr-22 md:max-w-[72%] md:space-y-1.5 md:pr-2'>
                    <div className='rounded-xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-sm'>
                        <p className='text-sm font-semibold text-white md:text-base'>BSc in Computer Science and Engineering</p>
                        <p className='mt-0.5 text-xs text-neutral-300 md:text-sm'>BRAC University · 2022 - 2026</p>
                        <p className='mt-1 text-xs font-medium text-mint md:text-sm'>CGPA: 3.61</p>
                    </div>

                    <div className='grid grid-cols-1 gap-2 sm:grid-cols-2'>
                        <div className='rounded-xl border border-white/10 bg-white/5 p-2.5'>
                            <p className='text-xs font-semibold text-white md:text-sm'>HSC (Science)</p>
                            <p className='mt-0.5 text-[11px] text-neutral-300 md:text-xs'>Sahid Ramizuddin Cantonment College</p>
                            <p className='mt-1 text-xs font-medium text-mint'>GPA: 5.00</p>
                        </div>
                        <div className='rounded-xl border border-white/10 bg-white/5 p-2.5'>
                            <p className='text-xs font-semibold text-white md:text-sm'>SSC (Science)</p>
                            <p className='mt-0.5 text-[11px] text-neutral-300 md:text-xs'>Naogaon Zilla School</p>
                            <p className='mt-1 text-xs font-medium text-mint'>GPA: 5.00</p>
                        </div>
                    </div>
                </div>
            </div>

            <figure className='pointer-events-none absolute -right-24 -bottom-14 z-10 block opacity-90 sm:-right-22 sm:-bottom-12 md:-right-20 md:-bottom-14'>
                <Globe className='w-[220px] max-w-none sm:w-[245px] md:w-[280px]' />
            </figure>
        </div>
        {/* Grid 4 */}
        <div className='grid-achievement-color grid-4'>
            <div className='relative z-10 flex h-full flex-col'>
                <div className='flex items-start'>
                    <div>
                        <p className='text-lg font-semibold tracking-tight text-white md:text-xl'>Achievements</p>
                        <p className='mt-1 text-xs text-white/75 md:text-sm'>Milestones that shaped my journey</p>
                    </div>
                </div>

                <div className='mt-3 space-y-1.5'>
                    <div className='rounded-xl border border-white/15 bg-white/10 p-2.5 backdrop-blur-sm'>
                        <p className='text-xs font-semibold text-white md:text-sm'>Duke of Edinburgh Program</p>
                        <p className='mt-0.5 text-[11px] text-white/80 md:text-xs'>Bronze Medal Recipient</p>
                    </div>

                    <div className='rounded-xl border border-white/15 bg-white/10 p-2.5 backdrop-blur-sm'>
                        <p className='text-xs font-semibold text-white md:text-sm'>Battle of Minds 2024</p>
                        <p className='mt-0.5 text-[11px] text-white/80 md:text-xs'>Secured Top 200 Position</p>
                    </div>

                    <div className='rounded-xl border border-white/15 bg-white/10 p-2.5 backdrop-blur-sm'>
                        <p className='text-xs font-semibold text-white md:text-sm'>EWU Case Competition</p>
                        <p className='mt-0.5 text-[11px] text-white/80 md:text-xs'>Finalist</p>
                    </div>
                </div>
            </div>

            <div className='pointer-events-none absolute -right-10 -bottom-10 h-28 w-28 rounded-full bg-white/15 blur-2xl'></div>
        </div>
        {/* Grid 5 */}
        <div className='grid-interest-color grid-5'>
            <div ref={grid5Container} className='relative z-10 flex h-full w-full items-center justify-center'>
                <div className='w-full md:hidden'>
                    <p className='text-center text-3xl font-semibold text-white/75'>Interests</p>
                    <div className='mt-4 grid grid-cols-2 gap-2'>
                        {interests.map((interest) => (
                            <div key={interest} className='rounded-full border border-white/20 bg-white/10 px-3 py-2 text-center text-xs font-medium text-white/90'>
                                {interest}
                            </div>
                        ))}
                    </div>
                </div>

                <div className='hidden md:block'>
                    <p className='text-4xl font-semibold text-white/70 md:text-5xl'>Interests</p>

                    <Card style={{rotate: '-8deg', top:'18%', left:'10%'}} text='Data Analysis' containerRef={grid5Container}/>
                    <Card style={{rotate: '9deg', top:'12%', left:'36%'}} text='Generative AI' containerRef={grid5Container}/>
                    <Card style={{rotate: '-10deg', top:'22%', right:'9%'}} text='Vision-Language Models' containerRef={grid5Container}/>
                    <Card style={{rotate: '11deg', bottom:'14%', left:'15%'}} text='Playing Instruments' containerRef={grid5Container}/>
                    <Card style={{rotate: '-7deg', bottom:'10%', left:'43%'}} text='Cooking' containerRef={grid5Container}/>
                    <Card style={{rotate: '8deg', bottom:'16%', right:'10%'}} text='Watching Series' containerRef={grid5Container}/>
                </div>
            </div>

            <div className='pointer-events-none absolute -left-10 -bottom-10 h-28 w-28 rounded-full bg-orange-200/25 blur-2xl'></div>
        </div>
        {/* Grid 6 */}
        <div className='grid-default-color grid-6'>
            <div className='relative z-10 w-full pr-2 md:w-[62%] md:pr-0'>
                <p className='text-lg font-semibold tracking-tight text-white md:text-2xl'>Tech Stack</p>
                <p className='mt-1 max-w-xl text-xs text-neutral-300 md:text-sm'>Tools I use to build data-driven, AI-powered, and full-stack products.</p>

                <div className='mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 md:mt-5 md:gap-3.5'>
                    {techStackGroups.map((group) => (
                        <div key={group.title} className='rounded-xl border border-white/15 bg-white/10 p-2.5 backdrop-blur-sm md:p-3'>
                            <p className='text-xs font-semibold uppercase tracking-[0.14em] text-mint md:text-[11px]'>{group.title}</p>
                            <p className='mt-1 text-[11px] leading-relaxed text-white/90 md:text-xs'>{group.items}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className='absolute inset-y-0 h-full w-full inset-s-[50%] flex items-center md:scale-125'>
                <Frameworks />
            </div>
        </div>
        
    </div>
        </div>
  </section>;
};

export default About;
