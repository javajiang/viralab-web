type IconProps = { size?: number; className?: string };

function SvgIcon({ children, size = 18, className }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}

export function ArrowUpIcon(props: IconProps) {
  return <SvgIcon {...props}><path d="m6 10 6-6 6 6M12 4v16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" /></SvgIcon>;
}

export function ArrowRightIcon(props: IconProps) {
  return <SvgIcon {...props}><path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" /></SvgIcon>;
}

export function PlayIcon(props: IconProps) {
  return <SvgIcon {...props}><path d="m9 7 8 5-8 5V7Z" fill="currentColor" /></SvgIcon>;
}

export function PlusIcon(props: IconProps) {
  return <SvgIcon {...props}><path d="M12 5v14M5 12h14" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" /></SvgIcon>;
}

export function SparklesIcon(props: IconProps) {
  return <SvgIcon {...props}><path d="M12 3.5 13.8 8l4.7 1.8-4.7 1.8-1.8 4.5-1.8-4.5-4.7-1.8L10.2 8 12 3.5Zm6 11 .7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" fill="currentColor" /></SvgIcon>;
}

export function SearchIcon(props: IconProps) {
  return <SvgIcon {...props}><circle cx="10.5" cy="10.5" r="5.5" stroke="currentColor" strokeWidth="1.7" /><path d="m15 15 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" /></SvgIcon>;
}

export function LayersIcon(props: IconProps) {
  return <SvgIcon {...props}><path d="m12 4 8 4-8 4-8-4 8-4Zm-7 8 7 3.5 7-3.5M5 16l7 3.5 7-3.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" /></SvgIcon>;
}

export function LinkIcon(props: IconProps) {
  return <SvgIcon {...props}><path d="m9.5 14.5 5-5m-7.7 7.7-1 .9a3.5 3.5 0 0 1-5-5l2.6-2.6a3.5 3.5 0 0 1 5 0m7.2 3a3.5 3.5 0 0 0 5 0l2.6-2.6a3.5 3.5 0 0 0-5-5l-1 .9a3.5 3.5 0 0 0-1 3.7" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" /></SvgIcon>;
}

export function MenuIcon(props: IconProps) {
  return <SvgIcon {...props}><path d="M5 8h14M5 16h14" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" /></SvgIcon>;
}

export function BookmarkIcon(props: IconProps) {
  return <SvgIcon {...props}><path d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-3.5L6 20V5.5a1 1 0 0 1 1-1Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.6" /></SvgIcon>;
}
