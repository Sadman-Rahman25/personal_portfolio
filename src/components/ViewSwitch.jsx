import { useView } from '../view/ViewContext';

const OPTIONS = [
  { value: 'research', label: 'Research' },
  { value: 'industry', label: 'Industry' },
];

// h-11 (44px) matches the Download CV button and meets the minimum touch-target size.
const ViewSwitch = ({ className = '', fullWidth = false }) => {
  const { view, setView } = useView();
  return (
    <div
      role="group"
      aria-label="Show my work for"
      className={`flex h-11 items-stretch gap-1 rounded-full border border-white/15 bg-primary/85 p-1 shadow-lg backdrop-blur-sm ${
        fullWidth ? 'w-full' : 'w-fit'
      } ${className}`}
    >
      {OPTIONS.map((option) => {
        const active = view === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => setView(option.value)}
            className={`cursor-pointer rounded-full px-5 text-sm font-semibold transition-colors md:text-base ${
              fullWidth ? 'flex-1' : ''
            } ${active ? 'bg-mint text-primary' : 'text-neutral-300 hover:text-white'}`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};

export default ViewSwitch;
