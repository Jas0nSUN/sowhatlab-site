export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute h-8 w-8 rotate-45 rounded-[6px] bg-brand-yellow/70 before:absolute before:left-1/2 before:top-1/2 before:h-14 before:w-2 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-brand-yellow/45 after:absolute after:left-1/2 after:top-1/2 after:h-2 after:w-14 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-brand-yellow/45 ${className}`}
    />
  );
}

export function NodeMotif({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute h-28 w-36 ${className}`}>
      <span className="absolute left-2 top-14 h-5 w-5 rounded-full border-4 border-brand-orange bg-white" />
      <span className="absolute left-16 top-4 h-6 w-6 rounded-full border-4 border-brand-orange bg-white" />
      <span className="absolute right-4 top-20 h-5 w-5 rounded-full border-4 border-brand-orange bg-white" />
      <span className="absolute left-7 top-[62px] h-1 w-20 -rotate-[34deg] rounded-full bg-brand-orange/70" />
      <span className="absolute left-[82px] top-12 h-1 w-20 rotate-[43deg] rounded-full bg-brand-orange/70" />
    </div>
  );
}
