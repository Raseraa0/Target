interface StatusChipProps {
  label: string;
  color: string;
  selected: boolean;
  onClick: () => void;
  ariaLabel?: string;
}

export function StatusChip({
  label,
  color,
  selected,
  onClick,
  ariaLabel,
}: StatusChipProps) {
  return (
    <button
      type="button"
      className={`status-chip${selected ? " is-selected selected" : ""}`}
      style={{ "--status-color": color } as React.CSSProperties}
      aria-pressed={selected}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span className="status-chip__mark" aria-hidden="true">
        {selected ? "✓" : ""}
      </span>
      <span className="status-chip__label">{label}</span>
    </button>
  );
}
