export type Lang = 'hi' | 'en';

export type AppRoute =
  | '/'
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
