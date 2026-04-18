import { OrbitingCircles } from './OrbitingCircle'

export function Frameworks() {
  const svgSkills = [
    'cplusplus',
    'css3',
    'git',
    'html5',
    'javascript',
    'microsoft',
    'react',
    'sqlite',
    'tailwindcss',
  ]

  const pngSkills = ['python', 'powerbi', 'excel', 'tensorflow', 'quartus']

  const skills = [
    ...svgSkills.map((skill) => ({ id: skill, src: `/assets/logos/${skill}.svg` })),
    ...pngSkills.map((skill) => ({ id: skill, src: `/assets/logos/${skill}.png` })),
  ]

  const reversedSkills = [...skills].reverse()

  return (
    <div className='relative flex h-60 w-full flex-col items-center justify-center overflow-visible'>
      <OrbitingCircles iconSize={40}>
        {skills.map((skill, index) => (
          <Icons key={`${skill.id}-${index}`} src={skill.src} />
        ))}
      </OrbitingCircles>
      <OrbitingCircles iconSize={25} radius={100} reverse speed={2}>
        {reversedSkills.map((skill, index) => (
          <Icons key={`${skill.id}-reverse-${index}`} src={skill.src} />
        ))}
      </OrbitingCircles>
    </div>
  )
}

const Icons = ({ src }) => (
  <img src={src} className="duration-200 rounded-sm hover:scale-110" alt="logo" />
)