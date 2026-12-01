import { useReveal } from '../hooks/useReveal';

export default function SectionHeading({ children }: { children: string }) {
  const ref = useReveal<HTMLDivElement>(0.6);

  return (
    <div ref={ref}>
      <h2 className="mask-line text-[clamp(2rem,4.2vw,3rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-on-surface">
        <span>{children}</span>
      </h2>
    </div>
  );
}
