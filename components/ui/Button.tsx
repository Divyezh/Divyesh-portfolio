'use client'

import React, { forwardRef } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { useMagnetic } from '@/hooks/useMagnetic'

export type ButtonVariant = 'primary' | 'accent' | 'ghost' | 'outline' | 'text-link'
export type ButtonSize = 'sm' | 'md' | 'lg'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: `bg-[#003b43] text-[#ecffb6] hover:bg-[#004a54] border border-[#ecffb6]/20
            rounded-[14px] pl-5 pr-1.5 py-1.5 font-semibold text-[13.5px] tracking-[0.02em]
            shadow-[0_6px_22px_rgba(0,22,26,0.38)] hover:shadow-[0_10px_28px_rgba(0,59,67,0.48)] transition-colors`,

  accent: `bg-[#d6fb00] text-[#003b43] hover:bg-[#c8eb00] border border-[#003b43]/15
           rounded-[14px] pl-5 pr-1.5 py-1.5 font-bold text-[13.5px] tracking-[0.02em]
           shadow-[0_6px_24px_rgba(214,251,0,0.28)] hover:shadow-[0_10px_32px_rgba(214,251,0,0.45)] transition-colors`,

  ghost: `bg-[#003b43]/75 text-[#ecffb6] border border-[#ecffb6]/25
          hover:border-[#d6fb00] hover:bg-[#004a54]
          rounded-[14px] pl-5 pr-1.5 py-1.5 font-medium text-[13.5px] tracking-[0.02em]
          transition-colors duration-300`,

  outline: `bg-transparent text-[#ecffb6] border border-[#ecffb6]/25
            hover:border-[#d6fb00] hover:text-[#d6fb00]
            rounded-[14px] pl-5 pr-1.5 py-1.5 font-medium text-[13.5px] tracking-[0.02em] transition-colors`,

  'text-link': `bg-transparent text-[#d6fb00] font-medium text-[14px]
                relative after:absolute after:bottom-0 after:left-0
                after:h-[1.5px] after:w-0 after:bg-[#d6fb00]
                after:transition-[width] after:duration-300 after:ease-out
                hover:after:w-full px-0 py-1`,
}

const ARROW_BOX_STYLE: Record<Exclude<ButtonVariant, 'text-link'>, string> = {
  primary: 'bg-[#d6fb00] text-[#003b43]',
  accent: 'bg-[#ecffb6] text-[#003b43]',
  ghost: 'bg-[#d6fb00] text-[#003b43]',
  outline: 'bg-[#ecffb6]/15 text-[#ecffb6] group-hover/btn:bg-[#d6fb00] group-hover/btn:text-[#003b43]',
}

const SIZE_MAP: Record<ButtonSize, { btn: string; box: string }> = {
  sm: { btn: '!text-[12px] !pl-4 !pr-1 !py-1 gap-2.5', box: 'w-7 h-7 rounded-[9px]' },
  md: { btn: 'gap-3.5', box: 'w-9 h-9 rounded-[10px]' },
  lg: { btn: '!text-[15px] !pl-6 !pr-2 !py-2 gap-4', box: 'w-10 h-10 rounded-[11px]' },
}

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'ref'> {
  variant?: ButtonVariant
  size?: ButtonSize
  showArrow?: boolean
  children: React.ReactNode
  className?: string
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', showArrow = true, children, className = '', ...props }, _ref) => {
    const { ref, springX, springY } = useMagnetic(0.28)
    const hasBoxArrow = variant !== 'text-link' && showArrow

    return (
      <motion.button
        ref={ref}
        style={{ x: springX, y: springY }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        className={`group/btn inline-flex items-center justify-center cursor-pointer select-none
                    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6fb00]
                    ${VARIANTS[variant]} ${variant !== 'text-link' ? SIZE_MAP[size].btn : ''} ${className}`}
        {...props}
      >
        <span>{children}</span>
        {hasBoxArrow && (
          <span
            aria-hidden="true"
            className={`inline-flex items-center justify-center shrink-0 transition-transform duration-300 group-hover/btn:scale-105 ${
              SIZE_MAP[size].box
            } ${ARROW_BOX_STYLE[variant]}`}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover/btn:translate-x-0.5"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </span>
        )}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'
