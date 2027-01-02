interface AppButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
}

export function AppButton({
  children,
  variant = "secondary",
  type = "button",
  onClick,
  disabled = false,
  ariaLabel,
}: AppButtonProps) {
  return (
    <button
      type={type}
      className={`app-button app-button--${variant}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
