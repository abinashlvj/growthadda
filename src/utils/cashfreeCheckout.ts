export type CashfreeMode = 'sandbox' | 'production';
export type CashfreeClient = ReturnType<NonNullable<Window['Cashfree']>>;

type CashfreeFactory = NonNullable<Window['Cashfree']>;

let cashfreeSdkPromise: Promise<CashfreeFactory> | null = null;

function loadCashfreeSdk(): Promise<CashfreeFactory> {
  if (window.Cashfree) return Promise.resolve(window.Cashfree);
  if (cashfreeSdkPromise) return cashfreeSdkPromise;

  cashfreeSdkPromise = new Promise<CashfreeFactory>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
    script.async = true;
    script.onload = () => {
      if (window.Cashfree) resolve(window.Cashfree);
      else reject(new Error('Cashfree checkout SDK failed to initialize.'));
    };
    script.onerror = () =>
      reject(new Error('Cashfree checkout SDK could not be loaded.'));
    document.head.appendChild(script);
  }).catch((error: unknown) => {
    cashfreeSdkPromise = null;
    throw error;
  });

  return cashfreeSdkPromise;
}

export async function initializeCashfreeClient(
  mode: CashfreeMode,
): Promise<CashfreeClient> {
  const factory = await loadCashfreeSdk();
  return factory({ mode });
}
