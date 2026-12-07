import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Reveal({
  children,
  className = '',
  delay = 0,
  as: Component = 'div',
}) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <Component
      ref={ref}
      className={`reveal-block ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Component>
  );
}
