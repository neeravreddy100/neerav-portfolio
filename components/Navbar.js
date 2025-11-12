import Link from 'next/link'
import { useRouter } from 'next/router'

export default function Navbar() {
  const router = useRouter()
  const nav = [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Projects' },
    { href: '/certificates', label: 'Certificates' },
    { href: '/papers', label: 'Papers' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <nav className="fixed w-full z-30 top-4">
      <div className="container-custom nav-glass rounded-3xl p-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold">
          Neerav Reddy
        </Link>

        <div className="hidden md:flex gap-6 items-center">
          {nav.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm ${
                router.pathname === item.href
                  ? 'text-brand-500 font-medium'
                  : 'text-slate-300'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="md:hidden">
          <Link
            href="/contact"
            className="text-sm px-3 py-2 rounded-md border border-slate-700"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  )
}