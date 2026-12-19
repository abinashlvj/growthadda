export type Lang = 'hi' | 'en';
export type ProductSite = 'career' | 'alankar';

export type AppRoute =
  | '/'
  | '/alankarpdfbook'
  | '/alankarpdfbook/payment-callback'
  | '/alankarpdfbook/privacy-policy'
  | '/alankarpdfbook/terms-of-service'
  | '/alankarpdfbook/refund-policy'
  | '/alankarpdfbook/contact-support'
  | '/careerblueprint'
  | '/careerblueprint/paymentstatus'
  | '/payment-callback'
  | '/contact-support'
  | '/privacy-policy'
  | '/terms-of-service'
  | '/refund-policy'
  | '/community-guidelines';

export interface NavigateOptions {
  hash?: string;
  search?: string;
}

export type NavigateFn = (route: AppRoute, options?: NavigateOptions) => void;
