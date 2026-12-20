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
        className="px-7 py-3 rounded-full bg-[--accent] text-[#070709] text-xs font-bold tracking-wide hover:bg-[#FDE047] transition-colors"
      >
        Return Home →
      </Link>
    </div>
  )
}
