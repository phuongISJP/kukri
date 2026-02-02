import React from 'react';

export interface PulseRings3Props extends React.SVGProps<SVGSVGElement> {
  /**
   * Size of the loading animation
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: 16,
  md: 24,
  lg: 32,
};

export function PulseRings3({ size = 'md', className = '', ...props }: PulseRings3Props) {
  const pixelSize = sizeMap[size];

  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width={pixelSize}
      height={pixelSize}
      viewBox="0 0 24 24"
      className={className}
      role="img"
      aria-label="Loading animation"
    >
      <title>pulse-rings-3</title>
      <path
        fill="currentColor"
        d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,20a9,9,0,1,1,9-9A9,9,0,0,1,12,21Z"
        transform="matrix(0 0 0 0 12 12)"
      >
        <animateTransform
          id="SVGr0dxBdJO"
          attributeName="transform"
          begin="0;SVG7Xy0ecki.begin+0.4s"
          calcMode="spline"
          dur="1.2s"
          keySplines=".52,.6,.25,.99"
          type="translate"
          values="12 12;0 0"
        />
        <animateTransform
          additive="sum"
          attributeName="transform"
          begin="0;SVG7Xy0ecki.begin+0.4s"
          calcMode="spline"
          dur="1.2s"
          keySplines=".52,.6,.25,.99"
          type="scale"
          values="0;1"
        />
        <animate
          attributeName="opacity"
          begin="0;SVG7Xy0ecki.begin+0.4s"
          calcMode="spline"
          dur="1.2s"
          keySplines=".52,.6,.25,.99"
          values="1;0"
        />
      </path>
      <path
        fill="currentColor"
        d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,20a9,9,0,1,1,9-9A9,9,0,0,1,12,21Z"
        transform="matrix(0 0 0 0 12 12)"
      >
        <animateTransform
          id="SVGp2dhBhxA"
          attributeName="transform"
          begin="SVGr0dxBdJO.begin+0.4s"
          calcMode="spline"
          dur="1.2s"
          keySplines=".52,.6,.25,.99"
          type="translate"
          values="12 12;0 0"
        />
        <animateTransform
          additive="sum"
          attributeName="transform"
          begin="SVGr0dxBdJO.begin+0.4s"
          calcMode="spline"
          dur="1.2s"
          keySplines=".52,.6,.25,.99"
          type="scale"
          values="0;1"
        />
        <animate
          attributeName="opacity"
          begin="SVGr0dxBdJO.begin+0.4s"
          calcMode="spline"
          dur="1.2s"
          keySplines=".52,.6,.25,.99"
          values="1;0"
        />
      </path>
      <path
        fill="currentColor"
        d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,20a9,9,0,1,1,9-9A9,9,0,0,1,12,21Z"
        transform="matrix(0 0 0 0 12 12)"
      >
        <animateTransform
          id="SVG7Xy0ecki"
          attributeName="transform"
          begin="SVGr0dxBdJO.begin+0.8s"
          calcMode="spline"
          dur="1.2s"
          keySplines=".52,.6,.25,.99"
          type="translate"
          values="12 12;0 0"
        />
        <animateTransform
          additive="sum"
          attributeName="transform"
          begin="SVGr0dxBdJO.begin+0.8s"
          calcMode="spline"
          dur="1.2s"
          keySplines=".52,.6,.25,.99"
          type="scale"
          values="0;1"
        />
        <animate
          attributeName="opacity"
          begin="SVGr0dxBdJO.begin+0.8s"
          calcMode="spline"
          dur="1.2s"
          keySplines=".52,.6,.25,.99"
          values="1;0"
        />
      </path>
    </svg>
  );
}

export default PulseRings3;
