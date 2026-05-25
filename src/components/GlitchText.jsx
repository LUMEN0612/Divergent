export default function GlitchText({ children, className = '', as: Tag = 'span' }) {
  return (
    <Tag className={`glitch-text ${className}`}>
      {children}
    </Tag>
  )
}
