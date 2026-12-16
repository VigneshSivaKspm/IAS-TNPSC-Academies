import React from 'react';

export function EditorialLabel({ children, dark = false, className = '' }) {
  return (
    <p className={`chapter-label ${dark ? 'text-[#C28B55]' : ''} ${className}`}>
      {children}
    </p>
  );
}

export function SectionHeading({
  label,
  heading,
  tamilHeading,
  description,
  dark = false,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl';

  return (
    <div className={`${alignment} ${className}`}>
      {label && (
        <div className={align === 'center' ? 'flex justify-center' : ''}>
          <EditorialLabel dark={dark}>{label}</EditorialLabel>
        </div>
      )}
      <h2
        className={`section-heading mt-3 whitespace-pre-line ${
          dark ? 'text-[#F8F5ED]' : 'text-[#20282A]'
        }`}
      >
        {heading}
      </h2>
      {tamilHeading && (
        <p
          lang="ta"
          className={`tamil-headline text-lg sm:text-xl mt-3 ${
            dark ? 'text-[#F1E3D2]' : 'text-[#8A4032]'
          }`}
        >
          {tamilHeading}
        </p>
      )}
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-[#E2EFF0]/90' : 'text-[#303B3D]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
