import { ReactNode } from 'react';

interface Props {
  title: string;
  extra?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Section({ title, extra, children, className = '' }: Props) {
  return (
    <section className={`px-4 mt-4 rise ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="title-section">{title}</div>
        {extra}
      </div>
      {children}
    </section>
  );
}