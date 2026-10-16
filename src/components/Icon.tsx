type IconName = 'arrow-up-right' | 'arrow-down' | 'arrow-up' | 'code' | 'asterisk';

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, string> = {
    'arrow-up-right': 'M5 19 19 5M5 5h14v14',
    'arrow-down': 'M12 4v16m-7-7 7 7 7-7',
    'arrow-up': 'M12 20V4m-7 7 7-7 7 7',
    code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
    asterisk: 'M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7',
  };
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
