interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-9 h-9' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#166534" />
      <path
        d="M12 10.5C12 9.67157 12.6716 9 13.5 9H22.5L28 14.5V29.5C28 30.3284 27.3284 31 26.5 31H13.5C12.6716 31 12 30.3284 12 29.5V10.5Z"
        fill="#FFFFFF"
      />
      <path d="M22.5 9V14.5H28" fill="#DCFCE7" />
      <path
        d="M15.5 22.5H23.5M23.5 22.5L20.5 19.5M23.5 22.5L20.5 25.5"
        stroke="#166534"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
