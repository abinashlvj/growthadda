import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  FileText,
  LoaderCircle,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  CAREER_BLUEPRINT_PDF_FILENAME,
  CAREER_BLUEPRINT_OFFER_PRICE,
} from '../config/careerBlueprint';
import './CareerBlueprint.css';

type PaymentState = 'checking' | 'paid' | 'pending' | 'failed' | 'error';

const PAYMENT_STATUS_POLL_INTERVAL_MS = 5000;
const MAX_AUTOMATIC_PAYMENT_RETRIES = 12;

interface CareerBlueprintPaymentStatusPageProps {
  search: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function CareerBlueprintPaymentStatusPage({
  search,
}: CareerBlueprintPaymentStatusPageProps) {
  const [paymentState, setPaymentState] = useState<PaymentState>('checking');
  const [orderAmount, setOrderAmount] = useState<number | null>(null);
  const [verifiedPaidOrderId, setVerifiedPaidOrderId] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const downloadLinkRef = useRef<HTMLAnchorElement>(null);
  const autoDownloadOrderIdRef = useRef('');

  const orderId = useMemo(
    () => new URLSearchParams(search).get('order_id')?.trim() || '',
    [search],
  );

  useEffect(() => {
    document.title = 'Payment Status — The Career Blueprint · Growth Adda';
  }, []);

  useEffect(() => {
    let active = true;
    let pollTimer: number | null = null;
    let retriesRemaining = MAX_AUTOMATIC_PAYMENT_RETRIES;
    if (!orderId) {
      setVerifiedPaidOrderId('');
      setPaymentState('failed');
      return () => {
        active = false;
      };
    }

    setPaymentState('checking');
    setVerifiedPaidOrderId('');

    const verifyPayment = async () => {
      try {
        const response = await fetch(
          `/api/payments/career-blueprint/verify-order?order_id=${encodeURIComponent(orderId)}`,
        );
        const payload: unknown = await response.json();
        if (
          !response.ok ||
          !isRecord(payload) ||
          typeof payload.amount !== 'number' ||
          !Number.isFinite(payload.amount)
        ) {
          throw new Error('Payment verification request failed.');
        }
        if (!active) return;

        setOrderAmount(payload.amount);
        if (payload.status === 'PAID') {
          setVerifiedPaidOrderId(orderId);
          setPaymentState('paid');
        } else if (payload.status === 'ACTIVE') {
          setPaymentState('pending');
          if (retriesRemaining > 0) {
            retriesRemaining -= 1;
            pollTimer = window.setTimeout(
              () => void verifyPayment(),
              PAYMENT_STATUS_POLL_INTERVAL_MS,
            );
          }
        } else {
          setPaymentState('failed');
        }
      } catch {
        if (active) setPaymentState('error');
      }
    };

    void verifyPayment();

    return () => {
      active = false;
      if (pollTimer !== null) window.clearTimeout(pollTimer);
    };
  }, [orderId, retryCount]);

  const isPaid =
    paymentState === 'paid' && verifiedPaidOrderId === orderId;

  useEffect(() => {
    if (
      !isPaid ||
      !orderId ||
      autoDownloadOrderIdRef.current === orderId ||
      !downloadLinkRef.current
    ) {
      return;
    }

    autoDownloadOrderIdRef.current = orderId;
    downloadLinkRef.current.click();
  }, [isPaid, orderId]);

  const formattedAmount =
    orderAmount === null
      ? `₹${CAREER_BLUEPRINT_OFFER_PRICE.toLocaleString('en-IN')}.00`
      : `₹${orderAmount.toLocaleString('en-IN', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`;
  const canRetry =
    !isPaid &&
    (paymentState === 'pending' ||
      paymentState === 'failed' ||
      paymentState === 'error');

  const heading =
    isPaid
      ? 'Payment successful!'
      : paymentState === 'pending'
        ? 'Payment is processing'
        : paymentState === 'checking'
          ? 'Verifying your payment'
          : 'Payment not confirmed';

  const statusLabel =
    isPaid
      ? 'Paid'
      : paymentState === 'pending'
        ? 'Pending'
        : paymentState === 'checking'
          ? 'Checking'
          : paymentState === 'error'
            ? 'Could not verify'
            : 'Not paid';

  useEffect(() => {
    document.documentElement.scrollTo({ top: 0, behavior: 'instant' });
  }, [paymentState]);

  return (
    <div className="cb-site cb-success-site">
      <header className="cb-header">
        <div className="cb-container cb-header-inner">
          <a className="cb-brand" href="/" aria-label="Growth Adda home">
            <img
              className="cb-brand-icon"
              src="/assets/career-blueprint/growth-adda-icon.png"
              alt=""
            />
            <img
              className="cb-brand-logo"
              src="/assets/career-blueprint/growth-adda-logo-light.svg"
              alt="Growth Adda"
            />
          </a>
          <a className="cb-button cb-button-secondary cb-back-link" href="/">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to the blueprint
          </a>
        </div>
      </header>

      <main className="cb-success-main">
        <section className="cb-success-card" aria-labelledby="cb-payment-heading">
          <div className="cb-success-heading">
            <span className={`cb-status-icon cb-status-${paymentState}`}>
              {paymentState === 'checking' ? (
                <LoaderCircle className="cb-spin" size={27} aria-hidden="true" />
              ) : isPaid ? (
                <CheckCircle2 size={28} aria-hidden="true" />
              ) : (
                <XCircle size={27} aria-hidden="true" />
              )}
            </span>
            <div>
              <span className={`cb-status-kicker cb-status-kicker-${paymentState}`}>
                {isPaid ? 'PAYMENT CONFIRMED' : 'PAYMENT STATUS'}
              </span>
              <h1 id="cb-payment-heading">{heading}</h1>
            </div>
          </div>

          <div className="cb-success-divider" />

          <div className="cb-receipt-grid">
            <section className="cb-receipt-panel" aria-label="Payment receipt">
              <span className="cb-panel-label">PAYMENT RECEIPT</span>
              <dl>
                <div><dt>Order ID</dt><dd className="cb-order-id">{orderId || '—'}</dd></div>
                <div><dt>Amount paid</dt><dd>{formattedAmount}</dd></div>
                <div>
                  <dt>Payment status</dt>
                  <dd className={`cb-payment-label cb-payment-label-${paymentState}`}>
                    <span />{statusLabel}
                  </dd>
                </div>
              </dl>
              {canRetry && (
                <button
                  type="button"
                  className="cb-button cb-button-secondary cb-full-width"
                  onClick={() => setRetryCount((count) => count + 1)}
                >
                  <RefreshCw size={16} aria-hidden="true" />
                  Check payment again
                </button>
              )}
            </section>

            <section className="cb-download-panel" aria-label="Career Blueprint download">
              <div className="cb-download-info">
                <span className="cb-file-icon"><FileText size={22} aria-hidden="true" /></span>
                <div>
                  <h2>{CAREER_BLUEPRINT_PDF_FILENAME}</h2>
                  <p>80 visual pages · 10 career guides</p>
                </div>
              </div>
              <p className="cb-download-description">
                {isPaid
                  ? 'Your payment is confirmed. Your download should start automatically. If it does not, use the button below.'
                  : paymentState === 'pending'
                    ? 'Your payment is still processing. The download will appear after Cashfree confirms it.'
                    : 'The e-book download becomes available after a successful, verified payment.'}
              </p>
              {isPaid && (
                <a
                  ref={downloadLinkRef}
                  className="cb-button cb-button-primary cb-full-width cb-download-button"
                  href={`/api/payments/career-blueprint/download?order_id=${encodeURIComponent(orderId)}`}
                  download={CAREER_BLUEPRINT_PDF_FILENAME}
                >
                  <Download size={17} aria-hidden="true" />
                  Download e-book PDF
                </a>
              )}
            </section>
          </div>

          <p className="cb-secure-footer">
            <ShieldCheck size={16} aria-hidden="true" />
            Payment status verified securely with Cashfree.
          </p>
        </section>
      </main>

      <footer className="cb-footer">
        <div className="cb-container cb-footer-inner">
          <a className="cb-brand" href="/">
            <img
              className="cb-brand-icon"
              src="/assets/career-blueprint/growth-adda-icon.png"
              alt=""
            />
            <img
              className="cb-brand-logo"
              src="/assets/career-blueprint/growth-adda-logo-light.svg"
              alt="Growth Adda"
            />
          </a>
          <nav className="cb-footer-links" aria-label="Legal and support links">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-of-service">Terms of Service</a>
            <a href="/refund-policy">Refund &amp; Cancellation Policy</a>
            <a href="/contact-support">Contact Support</a>
          </nav>
          <p>© 2026 Growth Adda. Career guidance, made practical.</p>
        </div>
      </footer>
    </div>
  );
}
