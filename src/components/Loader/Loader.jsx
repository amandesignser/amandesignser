function Loader({ label = 'Loading...' }) {
  return (
    <div
      className="inline-flex items-center gap-[0.6rem] text-[0.95rem] text-text-muted"
      role="status"
      aria-live="polite"
    >
      <span
        className="size-4 animate-[spin_0.8s_linear_infinite] rounded-full border-2 border-border border-t-accent"
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  )
}

export default Loader
