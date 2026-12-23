function Button({ children, href, ...props }) {
  if (href) {
    return <a className="button" href={href} {...props}>{children}</a>
  }

  return <button className="button" {...props}>{children}</button>
}

export default Button

