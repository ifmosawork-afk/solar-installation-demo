export default function SectionHeading({ eyebrow, title, intro, id, align = 'left', tone = 'dark', className = '' }) {
  const center = align === 'center'
  return (
    <div className={`reveal ${center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && <p className={`eyebrow ${center ? 'justify-center' : ''} ${tone === 'light' ? '[--eyebrow-color:var(--color-gold)]' : ''}`}>{eyebrow}</p>}
      <h2
        id={id}
        className={`mt-4 text-3xl leading-[1.12] font-extrabold sm:text-4xl lg:text-[2.75rem] ${tone === 'light' ? 'text-white' : ''}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${tone === 'light' ? 'text-white/70' : 'text-slate-600'}`}>
          {intro}
        </p>
      )}
    </div>
  )
}
