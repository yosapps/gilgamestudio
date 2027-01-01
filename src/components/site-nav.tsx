'use client';

import { Mail } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { messages } from '@/lib/i18n';
import { localePath } from '@/lib/features';
import Link from './localized-link';
import { LanguageSwitcher } from './language-switcher';
import { useTranslator } from './language-provider';

const links = [
  ['/', 'Home'],
  ['/games', messages.navigation.games],
  ['/minigames', messages.navigation.minigames],
  ['/assets', messages.navigation.assets],
  ['/blog', messages.navigation.journal],
  ['/about', messages.navigation.about],
];

export function SiteNav() {
  const t = useTranslator();
  const path = localePath(usePathname(), 'ja');
  return (
    <>
      <nav aria-label={t('メインナビゲーション')}>
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            aria-current={
              path === href
                ? 'page'
                : path.startsWith(href + '/')
                  ? 'location'
                  : undefined
            }
          >
            {label}
          </Link>
        ))}
      </nav>
      <LanguageSwitcher />
      <Link
        className="nav-contact"
        href="/contact"
        aria-label="Contact"
        aria-current={path === '/contact' ? 'page' : undefined}
      >
        <Mail size={18} strokeWidth={2.4} aria-hidden="true" />
        <span>Contact</span>
      </Link>
    </>
  );
}
