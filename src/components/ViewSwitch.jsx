import { useView } from '../view/ViewContext';

const OPTIONS = [
  { value: 'research', label: 'Research' },
  { value: 'industry', label: 'Industry' },
];

const ViewSwitch = ({ className = '' }) => {
  const { view, setView } = useView();
  return (
    <div
      role="group"
      aria-label="Show my work for"
      className={`inline-flex items-center gap-1 rounded-full border border-white/15 bg-primary/85 p-1 shadow-lg backdrop-blur-sm ${className}`}
    >
      {OPTIONS.map((option) => {
        const active = view === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => setView(option.value)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors md:px-5 md:text-base ${
              active ? 'bg-mint text-primary' : 'text-neutral-300 hover:text-white'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};

export default ViewSwitch;
