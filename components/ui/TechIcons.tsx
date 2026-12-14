import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function GitHubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.35.78 1.05.78 2.13v3.15c0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function NextJsMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9 15.5V8.5L16.8 18.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 8.5V12.5" strokeLinecap="round" />
    </svg>
  );
}

export function TypeScriptMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="2.5" />
      <path d="M7.5 11H12.5M10 11V17" strokeLinecap="round" />
      <path d="M16.8 11.6C16.2 11.1 15.3 10.9 14.6 11.2C13.8 11.5 13.6 12.5 14.3 13.1L16.1 14.2C16.9 14.7 16.9 16 15.9 16.6C15.1 17 14 16.9 13.4 16.3" strokeLinecap="round" />
    </svg>
  );
}

export function KotlinMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" {...props}>
      <path d="M4 4H20L12 12L20 20H4V4Z" strokeLinejoin="round" />
    </svg>
  );
}

export function DatabaseMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" {...props}>
      <ellipse cx="12" cy="6" rx="7.5" ry="3" />
      <path d="M4.5 6V18C4.5 19.66 7.86 21 12 21C16.14 21 19.5 19.66 19.5 18V6" />
      <path d="M4.5 12C4.5 13.66 7.86 15 12 15C16.14 15 19.5 13.66 19.5 12" />
    </svg>
  );
}

export function FlutterMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" {...props}>
      <path d="M14 3L5 12L8 15L20 3H14Z" strokeLinejoin="round" />
      <path d="M14 12L9.5 16.5L14 21H20L15.5 16.5L20 12H14Z" strokeLinejoin="round" />
    </svg>
  );
}

export function PythonMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" {...props}>
      <path d="M12 3C8.5 3 8.5 4.6 8.5 6.5V8.5H15.5V9.5H6.5C4.5 9.5 3 11 3 13.5C3 16 4.5 17.5 6.5 17.5H8.5V15C8.5 13.2 9.8 12 11.8 12H15.5C17 12 18 11 18 9.5V6.5C18 4.5 16.5 3 12 3Z" />
      <path d="M12 21C15.5 21 15.5 19.4 15.5 17.5V15.5H8.5V14.5H17.5C19.5 14.5 21 13 21 10.5C21 8 19.5 6.5 17.5 6.5H15.5" />
      <circle cx="10.8" cy="5.8" r="0.8" fill="currentColor" />
      <circle cx="13.2" cy="18.2" r="0.8" fill="currentColor" />
    </svg>
  );
}
