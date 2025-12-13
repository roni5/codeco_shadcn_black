import React from 'react';

/**
 *<TurbulentDissolve 
  topImage="/img/looking-down.jpg"
  bottomImage="/img/osaka02.jpg"
/>

// RIGHT position
<TurbulentDissolve 
  topImage="/img/looking-down.jpg"
  bottomImage="/img/osaka02.jpg"
  position="right"
/>

// CENTER position
<TurbulentDissolve 
  topImage="/img/looking-down.jpg"
  bottomImage="/img/osaka02.jpg"
  position="center"
/>

// Custom settings
<TurbulentDissolve 
  topImage="/img/looking-down.jpg"
  bottomImage="/img/osaka02.jpg"
  duration={12}
  breakpoint="md"
  className="opacity-80"
/>
 * 
 * 
 */
interface TurbulentDissolveProps {
  topImage: string;
  /**
   * Image shown underneath (revealed as top dissolves)
   */
  bottomImage: string;
  /**
   * Animation duration in seconds
   */
  duration?: number;
  /**
   * SVG width
   */
  width?: number;
  /**
   * SVG height
   */
  height?: number;
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Show on specific breakpoints (default: 'lg')
   */
  breakpoint?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'always';
  /**
   * Position (can be overridden with className)
   */
  position?: 'left' | 'right' | 'center';
}

const TurbulentDissolve: React.FC<TurbulentDissolveProps> = ({
  topImage,
  bottomImage,
  duration = 8,
  width = 800,
  height = 600,
  className = '',
  breakpoint = 'lg',
  position = 'left'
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
        ${className}
      `}
    >
      <div className="relative h-full">
        <div className="absolute inset-0 opacity-20 rounded-2xl blur-3xl" />
        <div className="pr-1 pb-1 border-opacity-20 h-full">
          <svg 
            width={width * 2} 
            height={height * 1.33}
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-full object-contain"
          >
            <title>Turbulent Dissolve Effect</title>
            <defs>
              <filter id="turbulent-dissolve" x="0%" y="0%">
                <feTurbulence type="fractalNoise" baseFrequency=".012" />
                <feColorMatrix type="luminanceToAlpha" />
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0">
                    <animate
                      attributeName="slope"
                      values="0;0;0;0;0;0.5;1;1.5;2;2;2;2;2;2;1.5;1;0.5;0"
                      dur={`${duration}s`}
                      repeatCount="indefinite"
                    />
                  </feFuncA>
                </feComponentTransfer>

                <feComponentTransfer>
                  <feFuncA type="discrete" tableValues="0 1" />
                </feComponentTransfer>

                <feGaussianBlur stdDeviation="1" />

                <feComposite
                  operator="in"
                  in="SourceGraphic"
                  result="overlay"
                />
                <feImage
                  href={bottomImage}
                  width={width}
                  height={height}
                  result="underlay"
                />

                <feComposite
                  operator="over"
                  in="overlay"
                  in2="underlay"
                />
              </filter>
            </defs>
            <image
              filter="url(#turbulent-dissolve)"
              width={width}
              height={height}
              href={topImage}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default TurbulentDissolve;