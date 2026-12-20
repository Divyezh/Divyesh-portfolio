'use client'

import React, { forwardRef } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { useMagnetic } from '@/hooks/useMagnetic'

export type ButtonVariant = 'primary' | 'accent' | 'ghost' | 'outline' | 'text-link'
export type ButtonSize = 'sm' | 'md' | 'lg'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: `bg-white text-[#070709] hover:bg-[#FACC15]
            rounded-full px-7 py-3 font-bold text-[13px] tracking-[0.04em]
            shadow-[0_2px_16px_rgba(0,0,0,0.45)] hover:shadow-[0_8px_28px_rgba(250,204,21,0.3)] transition-colors`,

  accent: `bg-[#FACC15] text-[#070709] hover:bg-[#FDE047]
           rounded-full px-7 py-3 font-bold text-[13px] tracking-[0.04em]
           shadow-[0_4px_22px_rgba(250,204,21,0.28)] hover:shadow-[0_8px_32px_rgba(250,204,21,0.48)] transition-colors`,

  ghost: `bg-transparent text-white border border-white/25
          hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#070709]
          rounded-full px-7 py-3 font-medium text-[13px] tracking-[0.04em]
          transition-colors duration-300`,

  outline: `bg-transparent text-white border border-white/20
            hover:border-[#FACC15] hover:text-[#FACC15]
            rounded-[6px] px-6 py-2.5 font-light text-[13px] tracking-[0.06em] transition-colors`,

  'text-link': `bg-transparent text-[#FACC15] font-medium text-[14px]
                relative after:absolute after:bottom-0 after:left-0
                after:h-[1.5px] after:w-0 after:bg-[#FACC15]
                after:transition-[width] after:duration-300 after:ease-out
                hover:after:w-full px-0 py-1`,
}

const SIZE_MAP: Record<ButtonSize, string> = {
  sm: '!text-[11px] !px-5 !py-2',
  md: '',
  lg: '!text-[15px] !px-9 !py-4',
}

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'ref'> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: React.ReactNode
  className?: string
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', children, className = '', ...props }, _ref) => {
    const { ref, springX, springY } = useMagnetic(0.3)

    return (
      <motion.button
        ref={ref}
        style={{ x: springX, y: springY }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        className={`inline-flex items-center justify-center gap-2 cursor-pointer select-none
                    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]
                    ${VARIANTS[variant]} ${variant !== 'text-link' ? SIZE_MAP[size] : ''} ${className}`}
        {...props}
      >
        {children}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'
