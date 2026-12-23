function Button({ children, href, variant = 'primary', className = '', ...props }) {
  const classes = [
    'button',
    variant === 'secondary' ? 'button-secondary' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button