import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

/* ============================================================
   Small, dependency-free visual primitives for the landing page.
   ============================================================ */

export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return reduced;
}

export function ApiVueMark({
  className,
  filled = false,
  strokeWidth = 1.5,
}: {
  className?: string;
  filled?: boolean;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 3.75 36.25 20 20 36.25 3.75 20 20 3.75Z"
        fill={filled ? 'currentColor' : 'none'}
        fillOpacity={filled ? 0.08 : 0}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M13.2 26.1 20 12.7l6.8 13.4"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.35 21.4h7.3"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="20" cy="26.4" r="1.65" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`av-wordmark ${className ?? ''}`}>
      <span className="av-wordmark__api">API</span>
      <span className="av-wordmark__vue">vue</span>
    </span>
  );
}

/* ------------------------------------------------------------
   Reveal on scroll. One transform + opacity transition; used by
   every editorial section so entrance motion stays consistent.
   ------------------------------------------------------------ */

export function Reveal({
  children,
  className = '',
  delay = 0,
  distance = 24,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`av-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={
        {
          '--av-reveal-delay': `${delay}ms`,
          '--av-reveal-distance': `${distance}px`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------
   Charts
   ------------------------------------------------------------ */

function smoothPath(points: Array<{ x: number; y: number }>) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let path = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1];
    const current = points[index];
    const midX = (previous.x + current.x) / 2;
    path += ` C ${midX.toFixed(2)} ${previous.y.toFixed(2)}, ${midX.toFixed(2)} ${current.y.toFixed(2)}, ${current.x.toFixed(2)} ${current.y.toFixed(2)}`;
  }
  return path;
}

export function MiniSparkline({
  values,
  className = '',
  strokeWidth = 1.6,
  showArea = true,
  height = 40,
}: {
  values: number[];
  className?: string;
  strokeWidth?: number;
  showArea?: boolean;
  height?: number;
}) {
  const rawId = useId();
  const gradientId = `av-spark-${rawId.replace(/:/g, '')}`;
  const width = 120;
  const padding = 3;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values.map((value, index) => ({
    x: padding + (index / Math.max(values.length - 1, 1)) * (width - padding * 2),
    y: height - padding - ((value - min) / range) * (height - padding * 2),
  }));

  const line = smoothPath(points);
  const area = `${line} L ${width - padding} ${height - padding} L ${padding} ${height - padding} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`av-sparkline ${className}`}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {showArea && <path d={area} fill={`url(#${gradientId})`} />}
      <path
        d={line}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const HEAT_COLORS = ['#e2ebf1', '#c9dce8', '#a9c3d6', '#819fba', '#5c7f9e'];

function seededValue(index: number, seed: number) {
  const value = Math.sin(index * 12.9898 + seed * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

export function Heatmap({
  weeks = 24,
  seed = 3,
  className = '',
}: {
  weeks?: number;
  seed?: number;
  className?: string;
}) {
  const cells = Array.from({ length: weeks * 7 }, (_, index) => {
    const value = seededValue(index, seed);
    if (value > 0.83) return 4;
    if (value > 0.64) return 3;
    if (value > 0.42) return 2;
    if (value > 0.2) return 1;
    return 0;
  });

  return (
    <div
      className={`av-heatmap ${className}`}
      role="img"
      aria-label="Illustrative contribution activity heatmap"
      style={{ '--av-heat-weeks': weeks } as CSSProperties}
    >
      {cells.map((level, index) => (
        <span
          key={index}
          className="av-heatmap__cell"
          style={{ backgroundColor: HEAT_COLORS[level] }}
        />
      ))}
    </div>
  );
}

export function Ring({
  value,
  size = 92,
  strokeWidth = 5,
  className = '',
  children,
}: {
  value: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  children?: ReactNode;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.max(0, Math.min(100, value)) / 100);

  return (
    <div className={`av-ring ${className}`} style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(106, 138, 168, 0.16)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="av-ring__content">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------
   Tiny keycap used in hero / nav / footer.
   ------------------------------------------------------------ */

export function SourceKey({
  code,
  className = '',
}: {
  code: string;
  className?: string;
}) {
  return <span className={`av-source-key ${className}`}>{code}</span>;
}
