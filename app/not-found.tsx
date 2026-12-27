import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[--bg] text-[--ink] flex flex-col items-center justify-center px-6 text-center">
      <span className="font-mono text-xs uppercase tracking-widest text-[--primary] mb-2">
        404 · Not Found
      </span>
      <h1 className="font-display font-black text-5xl sm:text-7xl tracking-tight mb-4">
        Page missing.
      </h1>
      <p className="text-[--mid] text-sm sm:text-base mb-8 max-w-md font-light">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="group/nf inline-flex items-center gap-3.5 pl-5 pr-1.5 py-1.5 rounded-[14px] bg-[--accent] text-[#003b43] text-[13px] font-bold tracking-wide hover:bg-[#c8eb00] transition-colors shadow-[0_6px_24px_rgba(214,251,0,0.28)]"
      >
        <span>Return Home</span>
        <span
          aria-hidden="true"
          className="w-8 h-8 rounded-[10px] bg-[#ecffb6] text-[#003b43] inline-flex items-center justify-center transition-transform group-hover/nf:scale-105"
        >
          →
        </span>
      </Link>
    </div>
  )
}
