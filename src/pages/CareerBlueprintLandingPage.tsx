import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  LockKeyhole,
  Pause,
  Play,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  CAREER_BLUEPRINT_OFFER_PRICE_LABEL,
  CAREER_BLUEPRINT_PRICE_LABEL,
} from "../config/careerBlueprint";
import {
  initializeCashfreeClient,
  type CashfreeMode,
} from "../utils/cashfreeCheckout";
import "./CareerBlueprint.css";

interface CreateOrderResponse {
  paymentSessionId: string;
  mode: CashfreeMode;
}

const GUIDES = [
  {
    category: "FIRST JOB",
    title: "How to Get Your First Job in India",
    description:
      "Choose one role, run a focused 60–90 day sprint, and apply across three hiring lanes.",
  },
  {
    category: "AI ERA",
    title: "How to Stay Relevant in the AI Era",
    description:
      "Build practical AI literacy while protecting the human judgment employers need.",
  },
  {
    category: "25 SKILLS",
    title: "Top 25 High-Demand Skills to Learn",
    description:
      "Find the right skill stack and turn it into proof with practical 30-day sprints.",
  },
  {
    category: "RESUME",
    title: "A Resume That Gets You Shortlisted",
    description:
      "Create an ATS-friendly resume with clear structure, keywords, and measurable proof.",
  },
  {
    category: "INTERVIEWS",
    title: "Crack Job Interviews: The Complete Guide",
    description:
      "Prepare your introduction, STAR stories, mock interviews, and thoughtful follow-ups.",
  },
  {
    category: "REMOTE",
    title: "How to Find Genuine Remote Jobs",
    description:
      "Spot credible opportunities, check for scams, and apply with confidence.",
  },
  {
    category: "SALARY",
    title: "How to Grow Your Salary and Career",
    description:
      "Track your impact, understand market benchmarks, and negotiate your next step.",
  },
  {
    category: "SWITCHING",
    title: "The Complete Career Switching Roadmap",
    description:
      "Translate your experience, build a bridge portfolio, and make a practical transition.",
  },
  {
    category: "CAREER PATH",
    title: "How to Choose the Right Career Path",
    description:
      "Compare your strengths with real opportunities and test a direction before committing.",
  },
  {
    category: "CREDENTIALS",
    title: "Degree vs Diploma vs Online Courses",
    description:
      "Evaluate the cost and value of a programme, then turn learning into visible proof.",
  },
];

const CAREER_BLUEPRINT_AUDIO_SRC =
  "/assets/career-blueprint/career-blueprint-audio.m4a";
const MICROSOFT_CLARITY_PROJECT_ID = "zuhxpw73pk";
const AUDIO_PLAYBACK_ERROR = "Audio playback is not supported in this browser.";

function formatAudioTime(seconds: number): string {
  const safeSeconds = Number.isFinite(seconds) ? Math.max(0, seconds) : 0;
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = Math.floor(safeSeconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

function getApiError(value: unknown, fallback: string): string {
  return isRecord(value) && typeof value.error === "string"
    ? value.error
    : fallback;
}

function isCreateOrderResponse(value: unknown): value is CreateOrderResponse {
  return (
    isRecord(value) &&
    typeof value.paymentSessionId === "string" &&
    (value.mode === "sandbox" || value.mode === "production")
  );
}

export function CareerBlueprintLandingPage() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutAvailable, setCheckoutAvailable] = useState(false);
  const [availabilityChecked, setAvailabilityChecked] = useState(false);
  const [availabilityError, setAvailabilityError] = useState("");

  useEffect(() => {
    const pagePath = window.location.pathname.replace(/\/+$/, "") || "/";
    if (
      !import.meta.env.PROD ||
      (pagePath !== "/" && pagePath !== "/careerblueprint") ||
      document.getElementById("microsoft-clarity-loader")
    ) {
      return;
    }

    const clarityLoader = document.createElement("script");
    clarityLoader.id = "microsoft-clarity-loader";
    clarityLoader.textContent = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${MICROSOFT_CLARITY_PROJECT_ID}");`;
    document.head.appendChild(clarityLoader);
  }, []);

  useEffect(() => {
    document.title = "The Career Blueprint — Growth Adda";
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute(
      "content",
      "An 80-page visual career blueprint with 10 practical guides for building your next career move in India.",
    );
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", "The Career Blueprint — Growth Adda");
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute(
        "content",
        "An 80-page visual career blueprint with 10 practical guides for building your next career move in India.",
      );
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/payments/career-blueprint/config")
      .then(async (response) => {
        const payload: unknown = await readJson(response);
        if (!response.ok || !isRecord(payload)) {
          throw new Error(
            getApiError(payload, "Secure checkout is temporarily unavailable."),
          );
        }
        return payload.checkoutAvailable === true;
      })
      .then((available) => {
        if (active) setCheckoutAvailable(available);
      })
      .catch((error: unknown) => {
        if (active) {
          setCheckoutAvailable(false);
          setAvailabilityError(
            error instanceof Error
              ? error.message
              : "Secure checkout is temporarily unavailable.",
          );
        }
      })
      .finally(() => {
        if (active) setAvailabilityChecked(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="cb-site">
      <div className="cb-launch-offer">
        <div className="cb-container cb-launch-offer-inner">
          <span className="cb-launch-offer-badge">
            Special New Year Offer <del>{CAREER_BLUEPRINT_PRICE_LABEL}</del>{" "}
            <span>{CAREER_BLUEPRINT_OFFER_PRICE_LABEL}</span>
          </span>
        </div>
      </div>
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
          <nav className="cb-nav" aria-label="Main navigation">
            <a href="#inside">Inside the e-book</a>
            <a href="#audio-preview">Original audio</a>
            <a href="#how-it-works">How it works</a>
          </nav>
          <button
            type="button"
            className="cb-button cb-button-primary cb-header-cta"
            onClick={() => setCheckoutOpen(true)}
          >
            Buy now
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </header>

      <main className="cb-container">
        <section className="cb-hero" aria-labelledby="cb-hero-title">
          <div className="cb-hero-copy">
            <div className="cb-eyebrow">
              <span className="cb-live-dot" />
              Career guide e-book <span>·</span> 80 visual pages <span>·</span>{" "}
              instant PDF
            </div>
            <h1 id="cb-hero-title">
              Clear answers for <em>your career,</em> in 10 steps.
            </h1>
            <p className="cb-hero-description">
              What top performers know about building a career in India—that
              degrees and colleges never teach. Ten real-life career problems,
              solved step by step.
            </p>
            <div className="cb-hero-actions">
              <button
                type="button"
                className="cb-button cb-button-primary cb-button-large"
                onClick={() => setCheckoutOpen(true)}
              >
                The Career Blueprint {CAREER_BLUEPRINT_OFFER_PRICE_LABEL}
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <a
                className="cb-button cb-button-secondary cb-button-large"
                href="#audio-preview"
              >
                <Play size={17} aria-hidden="true" />
                Listen to audio
              </a>
            </div>
            <div className="cb-proof-grid">
              <div className="cb-proof-item">
                <span className="cb-proof-icon">
                  <FileText size={17} aria-hidden="true" />
                </span>
                <span>
                  <strong>80 visual pages</strong>
                  <small>Ten practical career guides</small>
                </span>
              </div>
              <div className="cb-proof-item">
                <span className="cb-proof-icon">
                  <ShieldCheck size={17} aria-hidden="true" />
                </span>
                <span>
                  <strong>Secure checkout</strong>
                  <small>UPI, cards &amp; netbanking</small>
                </span>
              </div>
            </div>
          </div>

          <div
            className="cb-cover-stage"
            aria-label="Career Blueprint e-book preview"
          >
            <div className="cb-cover-glow" />
            <article className="cb-cover">
              <img
                className="cb-cover-photo"
                src="/assets/career-blueprint/career-blueprint-cover.jpg"
                alt="A mentor and graduate representing the Career Blueprint"
              />
              <div className="cb-cover-shade" />
              <a className="cb-cover-listen" href="#audio-preview">
                <Play size={14} fill="currentColor" aria-hidden="true" />
                Listen
              </a>
              <div className="cb-cover-title">
                <span>THE COMPLETE GUIDE</span>
                <strong>
                  The Career
                  <br />
                  Blueprint
                </strong>
                <i>Build a career with clarity.</i>
              </div>
            </article>
            <div className="cb-cover-caption">
              <span className="cb-caption-check">
                <Check size={13} />
              </span>
              <span>Made for your next move</span>
              <span className="cb-caption-divider" />
              <span>Phone · Tablet · PC</span>
            </div>
          </div>
        </section>

        <section className="cb-metrics" aria-labelledby="cb-metrics-title">
          <h2 className="cb-sr-only" id="cb-metrics-title">
            The Career Blueprint at a glance
          </h2>
          <div className="cb-metric">
            <strong>10 Guides</strong>
            <small>real-life career problems</small>
          </div>
          <div className="cb-metric">
            <strong>80 Pages</strong>
            <small>visual step-by-step guides</small>
          </div>
          <div className="cb-metric">
            <strong>25+ Skills</strong>
            <small>high-demand roles &amp; roadmaps</small>
          </div>
          <div className="cb-metric">
            <strong>{CAREER_BLUEPRINT_OFFER_PRICE_LABEL}</strong>
            <small>one-time, lifetime access</small>
          </div>
        </section>

        <CareerBlueprintAudioOverview />

        <section
          className="cb-product-story"
          aria-labelledby="cb-product-story-title"
        >
          <div className="cb-product-image-wrap">
            <img
              src="/assets/career-blueprint/book-preview.jpg"
              alt="The Career Blueprint e-book cover"
              loading="lazy"
            />
          </div>
          <div className="cb-product-copy">
            <span className="cb-section-kicker">
              THE COMPLETE 80-PAGE GUIDE
            </span>
            <h2 id="cb-product-story-title">
              Stop guessing your next move. <em>Own the blueprint.</em>
            </h2>
            <p>
              Degrees give you a starting line—not a map. Whether you are
              building your own career or gifting someone a clear,
              research-backed roadmap, these visual pages turn effort into
              practical next steps.
            </p>
            <div className="cb-product-facts">
              <div>
                <strong>10 Guides</strong>
                <small>Real problems solved</small>
              </div>
              <div>
                <strong>80 Pages</strong>
                <small>Scripts &amp; sprints</small>
              </div>
              <div>
                <strong>Instant PDF</strong>
                <small>Email &amp; WhatsApp</small>
              </div>
            </div>
            <div className="cb-product-action">
              <button
                type="button"
                className="cb-button cb-button-primary"
                onClick={() => setCheckoutOpen(true)}
              >
                Get your copy · {CAREER_BLUEPRINT_OFFER_PRICE_LABEL}
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              <span>One-time payment · Instant access</span>
            </div>
          </div>
        </section>

        <section
          className="cb-inside"
          id="inside"
          aria-labelledby="cb-inside-title"
        >
          <div className="cb-section-heading">
            <div>
              <span className="cb-section-kicker">INSIDE THE E-BOOK</span>
              <h2 id="cb-inside-title">
                A practical career guide, built around 10 real questions.
              </h2>
            </div>
            <span className="cb-page-count">
              8 pages per guide <i /> 80 pages total
            </span>
          </div>

          <div className="cb-content-grid">
            <div className="cb-guide-grid">
              {GUIDES.map((guide) => (
                <article className="cb-guide-card" key={guide.title}>
                  <div className="cb-guide-meta">
                    <span className="cb-guide-category">{guide.category}</span>
                  </div>
                  <h3>{guide.title}</h3>
                  <p>{guide.description}</p>
                </article>
              ))}
            </div>

            <aside className="cb-blueprint-card">
              <div className="cb-blueprint-card-heading">
                <div>
                  <h3>Blueprint breakdown</h3>
                  <p>One practical guide for every career milestone.</p>
                </div>
                <span className="cb-instant-badge">INSTANT PDF</span>
              </div>
              <dl className="cb-breakdown-list">
                <div>
                  <dt>Visual blueprints</dt>
                  <dd>80 pages</dd>
                </div>
                <div>
                  <dt>Core career problems</dt>
                  <dd>10 guides</dd>
                </div>
                <div>
                  <dt>Research citations</dt>
                  <dd>WEF · NIIT · Aon</dd>
                </div>
                <div>
                  <dt>High-demand skill map</dt>
                  <dd>25 skills</dd>
                </div>
                <div>
                  <dt>One-time price</dt>
                  <dd className="cb-price">
                    {CAREER_BLUEPRINT_OFFER_PRICE_LABEL}
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                className="cb-button cb-button-primary cb-full-width"
                onClick={() => setCheckoutOpen(true)}
              >
                Buy The Career Blueprint now
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              <p className="cb-one-time-note">One payment. Keep it for life.</p>
            </aside>
          </div>
        </section>

        <section
          className="cb-how"
          id="how-it-works"
          aria-labelledby="cb-how-title"
        >
          <div className="cb-how-copy">
            <span className="cb-section-kicker">BUILT FOR ACTION</span>
            <h2 id="cb-how-title">Less guessing. More forward motion.</h2>
            <p>
              Each guide turns a real career question into a clear framework you
              can use right away—grounded in research, shaped for the realities
              of work in India.
            </p>
          </div>
          <div className="cb-how-steps">
            <div>
              <span>01</span>
              <strong>Understand the decision</strong>
              <small>Start with a relatable career scenario.</small>
            </div>
            <div>
              <span>02</span>
              <strong>See the evidence</strong>
              <small>Use research and verified benchmarks.</small>
            </div>
            <div>
              <span>03</span>
              <strong>Take the next step</strong>
              <small>Follow visual actions you can execute.</small>
            </div>
          </div>
        </section>

        <section className="cb-final-cta" aria-labelledby="cb-final-title">
          <div>
            <span className="cb-section-kicker">
              YOUR NEXT STEP STARTS HERE
            </span>
            <h2 id="cb-final-title">Make your next career move with a plan.</h2>
            <p>10 guides · 80 visual pages · lifetime access</p>
          </div>
          <button
            type="button"
            className="cb-button cb-button-primary cb-button-large"
            onClick={() => setCheckoutOpen(true)}
          >
            Get The Career Blueprint · {CAREER_BLUEPRINT_OFFER_PRICE_LABEL}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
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

      <div className="cb-mobile-buy-bar">
        <span>
          <strong>{CAREER_BLUEPRINT_OFFER_PRICE_LABEL}</strong>
          <small>The Career Blueprint</small>
        </span>
        <button
          type="button"
          className="cb-button cb-button-primary"
          onClick={() => setCheckoutOpen(true)}
        >
          Buy now <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>

      {checkoutOpen && (
        <CareerBlueprintCheckoutDialog
          availabilityChecked={availabilityChecked}
          availabilityError={availabilityError}
          checkoutAvailable={checkoutAvailable}
          onClose={() => setCheckoutOpen(false)}
        />
      )}
    </div>
  );
}

function CareerBlueprintAudioOverview() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.25);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackError, setPlaybackError] = useState("");
  const progress =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.defaultPlaybackRate = playbackSpeed;
    audio.playbackRate = playbackSpeed;
  }, [playbackSpeed]);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      setPlaybackError("");
      void audio.play().catch(() => {
        setIsPlaying(false);
        setPlaybackError(AUDIO_PLAYBACK_ERROR);
      });
      return;
    }

    audio.pause();
  };

  const seekAudio = (value: string) => {
    const audio = audioRef.current;
    const nextTime = Number(value);
    if (!audio || !Number.isFinite(nextTime)) return;

    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const cyclePlaybackSpeed = () => {
    const speeds = [1, 1.25, 1.5];
    const nextSpeed =
      speeds[(speeds.indexOf(playbackSpeed) + 1) % speeds.length];
    setPlaybackSpeed(nextSpeed);
    if (audioRef.current) audioRef.current.playbackRate = nextSpeed;
  };

  return (
    <section
      className="cb-audio-preview"
      id="audio-preview"
      aria-labelledby="cb-audio-title"
    >
      <div className="cb-audio-heading">
        <span className="cb-section-kicker">ORIGINAL AUDIO · HINDI</span>
        <h2 id="cb-audio-title">Listen to what&apos;s inside the e-book.</h2>
        <p>Listen to the original audio included with the e-book.</p>
      </div>

      <audio
        ref={audioRef}
        className="cb-audio-source"
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          if (isPlaying) setPlaybackError(AUDIO_PLAYBACK_ERROR);
        }}
        aria-hidden="true"
      >
        <source
          src={CAREER_BLUEPRINT_AUDIO_SRC}
          type='audio/mp4; codecs="mp4a.40.2"'
        />
      </audio>

      <div className="cb-audio-player">
        <div className="cb-audio-player-main">
          <button
            type="button"
            className="cb-audio-play"
            aria-label={
              isPlaying ? "Pause original audio" : "Play original audio"
            }
            aria-pressed={isPlaying}
            onClick={togglePlayback}
          >
            {isPlaying ? (
              <Pause size={23} fill="currentColor" aria-hidden="true" />
            ) : (
              <Play size={23} fill="currentColor" aria-hidden="true" />
            )}
          </button>
          <div className="cb-audio-details">
            <div className="cb-audio-track-heading">
              <div>
                <strong lang="hi">
                  डिग्री से आगे — करियर का व्यावहारिक रास्ता
                </strong>
                <span>Original audio · Hindi</span>
              </div>
              <div className="cb-audio-meta">
                <button
                  type="button"
                  className="cb-audio-speed"
                  onClick={cyclePlaybackSpeed}
                  aria-label={`Playback speed ${playbackSpeed} times. Change speed.`}
                >
                  {playbackSpeed}x
                </button>
                <span>
                  {formatAudioTime(currentTime)} / {formatAudioTime(duration)}
                </span>
              </div>
            </div>
            <div className="cb-audio-progress-row">
              <div className="cb-audio-waveform" aria-hidden="true">
                {[8, 15, 23, 12, 19, 27, 16, 9].map((height, index) => (
                  <span key={index} style={{ height }} />
                ))}
              </div>
              <div className="cb-audio-progress">
                <span style={{ width: `${progress}%` }} />
                <input
                  className="cb-audio-seek"
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={Math.min(currentTime, duration)}
                  disabled={!duration}
                  onChange={(event) => seekAudio(event.currentTarget.value)}
                  aria-label="Seek through original audio"
                  aria-valuetext={`${formatAudioTime(currentTime)} of ${formatAudioTime(duration)}`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {playbackError && (
        <p className="cb-audio-error" role="alert">
          {playbackError}
        </p>
      )}
    </section>
  );
}

function CareerBlueprintCheckoutDialog({
  availabilityChecked,
  availabilityError,
  checkoutAvailable,
  onClose,
}: {
  availabilityChecked: boolean;
  availabilityError: string;
  checkoutAvailable: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !submitting) onClose();
    };
    document.body.classList.add("cb-dialog-open");
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("cb-dialog-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, submitting]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(
        "/api/payments/career-blueprint/create-order",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            phone,
            email,
            idempotencyKey: crypto.randomUUID(),
          }),
        },
      );
      const payload: unknown = await readJson(response);
      if (!response.ok) {
        throw new Error(
          getApiError(payload, "Unable to start checkout. Please try again."),
        );
      }
      if (!isCreateOrderResponse(payload)) {
        throw new Error("Unable to start checkout. Please try again.");
      }

      const client = await initializeCashfreeClient(payload.mode);
      const result = await client.checkout({
        paymentSessionId: payload.paymentSessionId,
        redirectTarget: "_self",
      });
      if (!result.redirect) {
        throw new Error("Payment was not completed. You can try again.");
      }
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Unable to start checkout. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="cb-dialog-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !submitting) onClose();
      }}
    >
      <section
        className="cb-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cb-dialog-title"
      >
        <button
          type="button"
          className="cb-dialog-close"
          aria-label="Close checkout"
          onClick={onClose}
          disabled={submitting}
        >
          <X size={20} aria-hidden="true" />
        </button>
        <div className="cb-dialog-secure">
          <LockKeyhole size={14} aria-hidden="true" />
          SECURE CHECKOUT
        </div>
        <h2 id="cb-dialog-title">The Career Blueprint</h2>
        <p className="cb-dialog-price">
          {CAREER_BLUEPRINT_OFFER_PRICE_LABEL} <span>· one-time</span>
        </p>

        <form className="cb-checkout-form" onSubmit={handleSubmit}>
          <label>
            <span className="cb-sr-only">Full name</span>
            <input
              autoComplete="name"
              maxLength={120}
              placeholder="Full name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label className="cb-phone-field">
            <span className="cb-country-code">
              <span className="cb-india-flag" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              +91
            </span>
            <span className="cb-sr-only">WhatsApp number</span>
            <input
              autoComplete="tel-national"
              inputMode="tel"
              maxLength={15}
              placeholder="WhatsApp number"
              required
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />
          </label>
          <label>
            <span className="cb-sr-only">Email</span>
            <input
              autoComplete="email"
              maxLength={254}
              placeholder="Email"
              required
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <p className="cb-checkout-note">
            {checkoutAvailable
              ? "Your download will be available after Cashfree confirms your payment."
              : availabilityError ||
                (availabilityChecked
                  ? "Checkout is currently unavailable. Please try again later."
                  : "Checking secure checkout availability…")}
          </p>
          {error && (
            <p className="cb-checkout-error" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="cb-button cb-button-primary cb-full-width cb-pay-button"
            disabled={submitting || !availabilityChecked || !checkoutAvailable}
          >
            {submitting
              ? "Starting secure checkout…"
              : !availabilityChecked
                ? "Checking availability…"
                : checkoutAvailable
                  ? `Pay ${CAREER_BLUEPRINT_OFFER_PRICE_LABEL} securely`
                  : "Checkout unavailable"}
            {!submitting && availabilityChecked && checkoutAvailable && (
              <ArrowRight size={17} aria-hidden="true" />
            )}
          </button>
        </form>

        <p className="cb-dialog-footnote">
          <ShieldCheck size={15} aria-hidden="true" />
          Payments are securely processed by Cashfree.
        </p>
      </section>
    </div>
  );
}
