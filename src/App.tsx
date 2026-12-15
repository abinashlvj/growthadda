/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useState } from 'react';
import { CommunityGuidelinesPage } from './pages/CommunityGuidelinesPage';
import { ContactSupportPage } from './pages/ContactSupportPage';
import { LandingPage } from './pages/LandingPage';
import { LegalPolicyPage } from './pages/LegalPolicyPage';
import { PaymentCallbackPage } from './pages/PaymentCallbackPage';
import type { AppRoute, Lang, NavigateOptions } from './types';

function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/payment-callback':
      return '/payment-callback';
    case '/contact-support':
      return '/contact-support';
    case '/privacy-policy':
      return '/privacy-policy';
    case '/terms-of-service':
      return '/terms-of-service';
    case '/refund-policy':
      return '/refund-policy';
    case '/community-guidelines':
      return '/community-guidelines';
    default:
      return '/';
  }
}

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem('ga_lang');
    if (saved === 'hi' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'hi';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => normalizeRoute(window.location.pathname));
  const [search, setSearch] = useState<string>(() => window.location.search);
  const [lang, setLang] = useState<Lang>(getInitialLang);

  const handleChangeLang = useCallback((nextLang: Lang) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem('ga_lang', nextLang);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
      setSearch(window.location.search);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute, options?: NavigateOptions) => {
    const nextSearch = options?.search ?? '';
    const nextHash = options?.hash ? `#${options.hash}` : '';
    const nextUrl = `${nextRoute}${nextSearch}${nextHash}`;
    window.history.pushState({}, '', nextUrl);
    setRoute(nextRoute);
    setSearch(nextSearch);

    if (options?.hash) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const el = document.getElementById(options.hash!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  switch (route) {
    case '/payment-callback':
      return (
        <PaymentCallbackPage
          lang={lang}
          search={search}
          onChangeLang={handleChangeLang}
          onNavigate={navigate}
        />
      );
    case '/contact-support':
      return (
        <ContactSupportPage
          lang={lang}
          onChangeLang={handleChangeLang}
          onNavigate={navigate}
        />
      );
    case '/privacy-policy':
      return (
        <LegalPolicyPage
          kind="privacy"
          lang={lang}
          onChangeLang={handleChangeLang}
          onNavigate={navigate}
        />
      );
    case '/terms-of-service':
      return (
        <LegalPolicyPage
          kind="terms"
          lang={lang}
          onChangeLang={handleChangeLang}
          onNavigate={navigate}
        />
      );
    case '/refund-policy':
      return (
        <LegalPolicyPage
          kind="refund"
          lang={lang}
          onChangeLang={handleChangeLang}
          onNavigate={navigate}
        />
      );
    case '/community-guidelines':
      return (
        <CommunityGuidelinesPage
          lang={lang}
          onChangeLang={handleChangeLang}
          onNavigate={navigate}
        />
      );
    default:
      return (
        <LandingPage
          lang={lang}
          onChangeLang={handleChangeLang}
          onNavigate={navigate}
        />
      );
  }
}
