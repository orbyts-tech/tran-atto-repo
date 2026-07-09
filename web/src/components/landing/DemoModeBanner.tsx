'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isDemoMode } from '@/core/config/demoMode';

export function DemoModeBanner() {
  if (!isDemoMode()) {
    return null;
  }

  const pathname = usePathname();

  return (
    <div className="demo-mode-banner" role="status">
      <p>
        <strong>Modo demonstração</strong> — dados fictícios, sem login. Alterações ficam apenas
        nesta sessão.
      </p>
      <nav className="demo-mode-banner__nav" aria-label="Navegação da demonstração">
        <Link
          href="/dashboard"
          className={pathname === '/dashboard' ? 'is-active' : undefined}
        >
          Portal do cliente
        </Link>
        <Link href="/admin" className={pathname === '/admin' ? 'is-active' : undefined}>
          Painel admin
        </Link>
        <Link href="/">Site</Link>
      </nav>
    </div>
  );
}
