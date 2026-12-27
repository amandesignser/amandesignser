import { classNames } from '../../utils/helpers.js'

const VARIANT_CLASSES = {
  primary:
    'border-transparent bg-accent text-accent-text hover:bg-accent-hover',
  secondary: 'border-border bg-bg-muted text-text',
}

function Button({
  children,
  variant = 'primary',
  type = 'button',
  className,
  ...props
}) {
  return (
    <button
      type={type}
      className={classNames(
        'inline-flex cursor-pointer items-center justify-center gap-2 rounded-radius border px-[1.1rem] py-[0.6rem] font-medium transition-colors duration-200',
        VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
