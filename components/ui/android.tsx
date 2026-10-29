'use client';

import React, { useId, type SVGProps } from 'react';

export interface AndroidProps extends SVGProps<SVGSVGElement> {
  width?: number | string;
  height?: number | string;
  src?: string;
  videoSrc?: string;
  className?: string;
}

export function Android({
  width = '100%',
  height = '100%',
  src,
  videoSrc,
  className,
  ...props
}: AndroidProps) {
  const uniqueId = useId().replace(/:/g, '');
  const clipId = `android_clip_${uniqueId}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 382 832"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Volume Up / Down Buttons (Right Side) */}
      <path
        d="M376 153H379C380.105 153 381 153.895 381 155V249C381 250.105 380.105 251 379 251H376V153Z"
        className="fill-[#4a475a] dark:fill-[#353344]"
      />
      {/* Power Button (Right Side) */}
      <path
        d="M376 301H379C380.105 301 381 301.895 381 303V351C381 352.105 380.105 353 379 353H376V301Z"
        className="fill-[#4a475a] dark:fill-[#353344]"
      />

      {/* Outer Phone Bezel Chassis */}
      <path
        d="M0 42C0 18.8041 18.804 0 42 0H336C359.196 0 378 18.804 378 42V788C378 811.196 359.196 830 336 830H42C18.804 830 0 811.196 0 788V42Z"
        className="fill-[#1f1c2e] stroke-[#3a3552] stroke-[1]"
      />

      {/* Inner Screen Bezel Rim */}
      <path
        d="M2 43C2 22.0132 19.0132 5 40 5H338C358.987 5 376 22.0132 376 43V787C376 807.987 358.987 825 338 825H40C19.0132 825 2 807.987 2 787V43Z"
        className="fill-[#0c0a15] stroke-[#1c182d] stroke-[0.5]"
      />

      {/* Screen Border Area */}
      <g clipPath={`url(#${clipId})`}>
        <path
          d="M9.25 48C9.25 29.3604 24.3604 14.25 43 14.25H335C353.64 14.25 368.75 29.3604 368.75 48V780C368.75 798.64 353.64 813.75 335 813.75H43C24.3604 813.75 9.25 798.64 9.25 780V48Z"
          className="fill-[#06050b]"
        />
      </g>

      {/* Screen Image Display */}
      {src && (
        <image
          href={src}
          width="360"
          height="800"
          x="9"
          y="14"
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
        />
      )}

      {/* Video Support */}
      {videoSrc && (
        <foreignObject
          width="360"
          height="800"
          x="9"
          y="14"
          clipPath={`url(#${clipId})`}
        >
          <video
            className="w-full h-full object-cover"
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
          />
        </foreignObject>
      )}

      {/* Camera Hole Punch Outer Ring */}
      <circle
        cx="189"
        cy="28"
        r="9"
        className="fill-[#08070f] stroke-[#242135] stroke-[1]"
      />
      {/* Camera Hole Punch Inner Lens */}
      <circle
        cx="189"
        cy="28"
        r="4"
        className="fill-[#131124]"
      />
      {/* Subtle lens reflection glare */}
      <circle
        cx="190"
        cy="27"
        r="1.2"
        className="fill-white/60"
      />

      {/* Screen Glass Corner Clip Definition */}
      <defs>
        <clipPath id={clipId}>
          <rect
            width="360"
            height="800"
            rx="33"
            ry="25"
            transform="translate(9 14)"
          />
        </clipPath>
      </defs>
    </svg>
  );
}

export default Android;
