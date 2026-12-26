import Image from 'next/image'
import Link from 'next/link'

export default function BrandMark() {
  return (
    <Link
      href="/"
      className="brand-mark"
      aria-label="GP Auto's — naar de homepage"
    >
      <span className="brand-symbol">
        <Image src="/logo-mark.png" alt="" width={148} height={84} priority />
      </span>
      <span className="brand-wordmark">
        GP Auto&apos;s
      </span>
    </Link>
  )
}
