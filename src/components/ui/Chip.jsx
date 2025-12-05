function Chip({ children, className = '' }) {
  return <span className={`cs-chip ${className}`}>{children}</span>;
}

export default Chip;
