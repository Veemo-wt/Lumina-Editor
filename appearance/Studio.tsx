import type { CSSProperties, InputHTMLAttributes } from 'react';
import { useDesign } from './appearance';

// D2 Studio pixel masks converted to compact SVG paths. See /lumina-studio-NOTICE.txt.
const icons = {
  upload: { grid: 8, d: 'M1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM5 3h1v1h-1zM1 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM3 5h1v1h-1zM4 5h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM3 7h1v1h-1zM4 7h1v1h-1z' },
  mode: { grid: 16, d: 'M2 1h1v1h-1zM3 1h1v1h-1zM4 1h1v1h-1zM5 1h1v1h-1zM6 1h1v1h-1zM7 1h1v1h-1zM8 1h1v1h-1zM9 1h1v1h-1zM10 1h1v1h-1zM11 1h1v1h-1zM12 1h1v1h-1zM13 1h1v1h-1zM1 2h1v1h-1zM14 2h1v1h-1zM0 3h1v1h-1zM6 3h1v1h-1zM15 3h1v1h-1zM0 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM15 4h1v1h-1zM0 5h1v1h-1zM4 5h1v1h-1zM5 5h1v1h-1zM6 5h1v1h-1zM15 5h1v1h-1zM0 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM15 6h1v1h-1zM0 7h1v1h-1zM3 7h1v1h-1zM4 7h1v1h-1zM5 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM15 7h1v1h-1zM0 8h1v1h-1zM3 8h1v1h-1zM4 8h1v1h-1zM5 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM15 8h1v1h-1zM0 9h1v1h-1zM3 9h1v1h-1zM4 9h1v1h-1zM5 9h1v1h-1zM6 9h1v1h-1zM7 9h1v1h-1zM8 9h1v1h-1zM9 9h1v1h-1zM10 9h1v1h-1zM11 9h1v1h-1zM12 9h1v1h-1zM15 9h1v1h-1zM0 10h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM11 10h1v1h-1zM15 10h1v1h-1zM0 11h1v1h-1zM5 11h1v1h-1zM6 11h1v1h-1zM7 11h1v1h-1zM8 11h1v1h-1zM9 11h1v1h-1zM10 11h1v1h-1zM15 11h1v1h-1zM0 12h1v1h-1zM6 12h1v1h-1zM7 12h1v1h-1zM8 12h1v1h-1zM9 12h1v1h-1zM15 12h1v1h-1zM1 13h1v1h-1zM14 13h1v1h-1zM2 14h1v1h-1zM3 14h1v1h-1zM4 14h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM8 14h1v1h-1zM9 14h1v1h-1zM10 14h1v1h-1zM11 14h1v1h-1zM12 14h1v1h-1zM13 14h1v1h-1z' },
  next: { grid: 12, d: 'M4 3h1v1h-1zM4 8h1v1h-1zM5 3h1v1h-1zM5 8h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 5h1v1h-1zM7 6h1v1h-1zM5 7h1v1h-1zM6 7h1v1h-1zM6 5h1v1h-1zM6 6h1v1h-1z' },
};

export function StudioIcon({ name }: { name: keyof typeof icons }) {
  const { grid, d } = icons[name];
  return (
    <svg aria-hidden="true" className="studio-icon" width={name === 'next' ? 18 : 16} height={name === 'next' ? 18 : 16}
      viewBox={`0 0 ${grid} ${grid}`} fill="currentColor">
      <path d={d} />
    </svg>
  );
}

// Presentation only. The enclosing label owns file selection and busy state.
export function StudioFolder({ sheet = 'Aa' }: { sheet?: string }) {
  if (useDesign() !== 'studio') return null;
  return (
    <span className="studio-folder" aria-hidden="true">
      <span className="folder-back" />
      <span className="sheet sheet-back" />
      <span className="sheet sheet-front"><b>{sheet}</b></span>
      <span className="folder-cover"><StudioIcon name="upload" /></span>
    </span>
  );
}

export function StudioFileAction({ formats }: { formats?: string }) {
  if (useDesign() !== 'studio') return null;
  return (
    <>
      <span className="studio-action neu-convex">Wybierz plik <StudioIcon name="next" /></span>
      {formats && <span className="studio-formats">{formats}</span>}
    </>
  );
}

// D2 Studio LoaderPinwheel. Spin only during parsing, never on an idle screen.
export function StudioLoader() {
  if (useDesign() !== 'studio') return null;
  return (
    <svg className="studio-loader" aria-hidden="true" width="40" height="40" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6">
      <path d="M22 12a1 1 0 0 1-10 0 1 1 0 0 0-10 0" />
      <path d="M7 20.7a1 1 0 1 1 5-8.7 1 1 0 1 0 5-8.6" />
      <path d="M7 3.3a1 1 0 1 1 5 8.6 1 1 0 1 0 5 8.6" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}

export function StudioSwitch(props: InputHTMLAttributes<HTMLInputElement>) {
  const studio = useDesign() === 'studio';
  return <input {...props} type="checkbox" role={studio ? 'switch' : undefined} />;
}

interface RangeProps extends InputHTMLAttributes<HTMLInputElement> {
  value: number;
  min: number | string;
  max: number | string;
  step: number | string;
  warning?: boolean;
}

// The native input owns dragging, keyboard changes, step rounding and focus.
// A separate groove and handle avoid competing browser and legacy track styles.
export function StudioRange({ warning, ...props }: RangeProps) {
  const studio = useDesign() === 'studio';
  if (!studio) return <input {...props} type="range" />;

  const start = Number(props.min);
  const end = Number(props.max);
  const step = Number(props.step);
  const offset = Math.round((props.value - start) / step) * step;
  const position = Math.max(0, Math.min(1, offset / (end - start)));

  return (
    <span className="studio-range" data-warning={warning || undefined}
      style={{ '--position': position } as CSSProperties}>
      <input {...props} type="range" className="studio-native-range" style={undefined} />
      <span className="studio-groove" aria-hidden="true" />
      <span className="studio-travel" aria-hidden="true"><span /></span>
    </span>
  );
}
