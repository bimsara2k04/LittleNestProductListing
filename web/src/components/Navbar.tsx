'use client';

import Link from 'next/link';
import { ShoppingBag, Heart, Search } from 'lucide-react';

export function Navbar() {
  return (
    <header
      className="sticky top-0 z-50 glass"
      style={{ borderBottom: '1px solid var(--color-border)' }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          id="nav-logo"
          className="flex items-center gap-2 font-bold text-lg tracking-tight"
          style={{ color: 'var(--color-text)' }}
        >
          <ShoppingBag
            size={22}
            style={{ color: 'var(--color-primary)' }}
            strokeWidth={2.5}
          />
          <span>
            Little<span style={{ color: 'var(--color-primary)' }}>Nest</span>
          </span>
        </Link>

        {/* Nav actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            id="nav-browse"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium transition-colors hover:opacity-80 px-3 py-1.5 rounded-lg"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <Search size={15} />
            Browse
          </Link>
          <Link
            href="/?wishlist=true"
            id="nav-wishlist"
            className="flex items-center gap-1.5 text-sm font-medium transition-colors hover:opacity-80 px-3 py-1.5 rounded-lg"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <Heart size={15} />
            <span className="hidden sm:inline">Wishlist</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
