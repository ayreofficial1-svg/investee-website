/** Primary / secondary button. Renders <a> when href is given, otherwise <button>. */
export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  children,
  ...rest
}) {
  const cls = `button button--${variant}${size === 'sm' ? ' button--sm' : ''} ${className}`.trim();
  if (href) {
    return (
      <a className={cls} href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}
