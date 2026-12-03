import { useReveal } from '../hooks/useReveal';

interface SectionHeadingProps {
  children: string;
  as?: 'h1' | 'h2';
}

export default function SectionHeading({ children, as: Tag = 'h2' }: SectionHeadingProps) {
  const ref = useReveal<HTMLDivElement>(0.6);

  return (
    <div ref={ref}>
      <Tag className="mask-line text-[clamp(2rem,4.2vw,3rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-on-surface">
        <span>{children}</span>
      </Tag>
    </div>
  );
}
