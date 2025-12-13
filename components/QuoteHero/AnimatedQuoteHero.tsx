import React from 'react';
import styles from './AnimatedQuote.module.css';

interface QuoteLine {
  text: string;
  delay: 'one' | 'two' | 'three' | 'four' | 'five';
}

interface AnimatedQuoteHeroProps {
  /**
   * Array of quote lines with their delay classes
   */
  lines?: QuoteLine[];
  /**
   * Position in hero section
   */
  position?: 'left' | 'right' | 'center';
  /**
   * Show on specific breakpoints
   */
  breakpoint?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'always';
  /**
   * Additional wrapper classes
   */
  className?: string;
}

const defaultLines: QuoteLine[] = [
  { text: '"The most important thing', delay: 'one' },
  { text: 'is to enjoy your life', delay: 'two' },
  { text: '-- to be happy --', delay: 'three' },
  { text: 'it\'s all that matters."', delay: 'four' },
  { text: '- Audrey Hepburn', delay: 'five' }
];

const AnimatedQuoteHero: React.FC<AnimatedQuoteHeroProps> = ({
  lines = defaultLines,
  position = 'right',
  breakpoint = 'lg',
  className = ''
}) => {
  const breakpointClass = breakpoint === 'always' ? 'block' : `hidden ${breakpoint}:block`;
  
  const positionClasses = {
    left: 'left-0 md:left-32',
    right: 'right-0 md:right-32',
    center: 'left-1/2 -translate-x-1/2'
  };

  return (
    <div 
      className={`
        ${breakpointClass}
        absolute top-9 ${positionClasses[position]} bottom-0 
        w-full sm:w-3/5 md:w-2/5 lg:w-2/5
        flex items-center justify-center
        ${className}
      `}
    >
      <div className={styles.container}>
        {lines.map((line, index) => (
          <p 
            key={index}
            className={`${styles.line} ${styles[line.delay]}`}
          >
            {line.text}
          </p>
        ))}
      </div>
    </div>
  );
};

export default AnimatedQuoteHero;

/*import AnimatedQuoteHero from '@/components/AnimatedQuoteHero';

// RIGHT side (default - opposite of image)
<AnimatedQuoteHero />

// LEFT side
<AnimatedQuoteHero position="left" />

// CENTER
<AnimatedQuoteHero position="center" />

// Custom quote
<AnimatedQuoteHero 
  lines={[
    { text: 'Your custom', delay: 'one' },
    { text: 'quote here', delay: 'two' }
  ]}
  position="right"
  breakpoint="md"
/>  */


/* 
<section className="relative mt-23 pb-8 overflow-y-hidden bg-neutral-950">
  <TurbulentDissolve 
    topImage="/img/looking-down.jpg"
    bottomImage="/img/osaka02.jpg"
    position="left"
  />
  
  <AnimatedQuoteHero position="right" />
</section>  */

