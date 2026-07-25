interface Props {
  children: React.ReactNode;
  className?: string;
  ivory?: boolean;
}

export default function SectionLabel({ children, className = "", ivory }: Props) {
  return (
    <p
      className={`label-xs ${ivory ? "text-studio-bg/50" : ""} ${className}`}
    >
      {children}
    </p>
  );
}
