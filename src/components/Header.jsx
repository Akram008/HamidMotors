import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

// Usage:
// <Header logo="/logo.svg" navItems={[{label:'Home', href:'/'}, {label:'About', href:'/about'}]} />

const Header = () =>  {
  const [open, setOpen] = useState(false)

  const items = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'About', href: '/about' },
    { label: 'Contact Us', href: '/contactUs' }
  ]

  return (
    <header
      className="fixed inset-x-0 top-0 z-50"
      style={{ backgroundColor: '#fbfbfd' }} // subtle shade of white
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div className="flex items-center flex-1">
            <a href="/" className="flex items-center gap-3">
              <img src='/images/IMG-20251111-WA0001.jpg' alt="Logo" className="h-8 w-auto" />
              <span className="sr-only">Homepage</span>
            </a>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex md:items-center md:space-x-6">
            {items.map((it, idx) => (
              <a
                key={idx}
                href={it.href}
                className="text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                {it.label}
              </a>
            ))}
          </nav>

          {/* Right actions (example) */}

          {/* Mobile hamburger */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setOpen((s) => !s)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="p-2 rounded-md inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden"
          >
            <motion.div
              initial={{ y: -8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="pt-2 pb-6 border-t"
              style={{ backgroundColor: '#fbfbfd' }}
            >
              <div className="px-4 space-y-3">
                {items.map((it, idx) => (
                  <a
                    key={idx}
                    href={it.href}
                    onClick={() => setOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
                  >
                    {it.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  )
}

export default Header 