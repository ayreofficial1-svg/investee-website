import Container from './Container.jsx';

/**
 * Page section. variant: "default" | "raised". level: heading level of the title (default 2).
 * When title is given, the section is labelled by its heading.
 */
export default function Section({ id, title, level = 2, variant = 'default', className = '', layout = '', children }) {
  const Heading = `h${level}`;
  const headingId = id && title ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      className={`section section--${variant} ${className}`.trim()}
      aria-labelledby={headingId}
      tabIndex={id ? -1 : undefined}
    >
      <Container className={layout}>
        {title ? (
          <Heading id={headingId} className="section__title">
            {title}
          </Heading>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
