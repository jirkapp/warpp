import { useState } from "react";

const ACCESS_EMAIL = "test@warp.sk";
const ACCESS_PASSWORD = "test2011";

const experiencePillars = ["Graphite shell", "Spectral signal", "Liquid glass UI"];

export default function WarpTechnoPreview() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const hasValidCredentials =
      email.trim().toLowerCase() === ACCESS_EMAIL && password === ACCESS_PASSWORD;

    if (hasValidCredentials) {
      setIsAuthenticated(true);
      setError("");
      return;
    }

    setError("Access denied. Check your private WARP credentials.");
  };

  return (
    <main className="warp-shell min-h-screen overflow-hidden bg-warp-black text-warp-ice">
      <div className="warp-noise" aria-hidden="true" />
      <div className="warp-orb warp-orb-magenta" aria-hidden="true" />
      <div className="warp-orb warp-orb-cyan" aria-hidden="true" />
      <div className="warp-grid" aria-hidden="true" />

      <section className="relative z-10 flex min-h-screen items-stretch px-4 py-4 sm:px-8 lg:px-10">
        <div className="warp-stage mx-auto grid w-full max-w-7xl grid-cols-1 overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.035] shadow-[0_30px_120px_rgba(0,0,0,0.55)] backdrop-blur-3xl sm:rounded-[2rem] lg:grid-cols-[1.12fr_0.88fr]">
          <BrandPanel />
          <AccessPanel
            email={email}
            error={error}
            isAuthenticated={isAuthenticated}
            onEmailChange={setEmail}
            onPasswordChange={setPassword}
            onSubmit={handleSubmit}
            password={password}
          />
        </div>
      </section>
    </main>
  );
}

function BrandPanel() {
  return (
    <div className="relative flex min-h-[48vh] flex-col justify-between overflow-hidden border-b border-white/10 p-7 sm:p-10 lg:min-h-0 lg:border-b-0 lg:border-r lg:p-14 xl:p-16">
      <div className="warp-panel-glow" aria-hidden="true" />
      <div className="warp-rings" aria-hidden="true" />

      <header className="relative flex items-center justify-between gap-6">
        <a className="group flex items-center gap-4" href="#access" aria-label="WARP TECHNO access">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.15] bg-white/[0.06] text-sm font-semibold tracking-[0.18em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition group-hover:border-white/25">
            WT
          </span>
          <span>
            <span className="block text-sm font-semibold uppercase tracking-[0.32em] text-white">
              WARP
            </span>
            <span className="mt-1 block text-[0.65rem] uppercase tracking-[0.44em] text-warp-muted">
              Techno
            </span>
          </span>
        </a>

        <p className="hidden rounded-full border border-white/10 bg-black/25 px-4 py-2 text-[0.66rem] uppercase tracking-[0.28em] text-warp-muted sm:block">
          Private preview
        </p>
      </header>

      <div className="relative my-14 max-w-3xl lg:my-0">
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.46em] text-warp-cyan/[0.85]">
          Underground event system
        </p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[0.9] tracking-[-0.08em] text-white sm:text-7xl lg:text-8xl xl:text-[7.2rem]">
          Premium dark techno infrastructure.
        </h1>
        <p className="mt-8 max-w-2xl text-base leading-8 text-warp-muted sm:text-lg">
          WARP TECHNO is shaping a cinematic, high-fidelity event experience for selectors,
          crews, and late-night audiences. Enter the private signal to preview the build state.
        </p>
      </div>

      <div className="relative grid gap-3 text-xs uppercase tracking-[0.28em] text-warp-muted sm:grid-cols-3">
        {experiencePillars.map((pillar) => (
          <div
            className="rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-4 backdrop-blur-xl"
            key={pillar}
          >
            {pillar}
          </div>
        ))}
      </div>
    </div>
  );
}

function AccessPanel({
  email,
  error,
  isAuthenticated,
  onEmailChange,
  onPasswordChange,
  onSubmit,
  password,
}) {
  return (
    <div id="access" className="relative flex items-center justify-center p-6 sm:p-10 lg:p-12">
      <div className="warp-access-card w-full max-w-md rounded-[1.75rem] border border-white/[0.12] bg-[#111116]/55 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur-3xl sm:p-8">
        {isAuthenticated ? (
          <DevelopmentNotice />
        ) : (
          <LoginForm
            email={email}
            error={error}
            onEmailChange={onEmailChange}
            onPasswordChange={onPasswordChange}
            onSubmit={onSubmit}
            password={password}
          />
        )}
      </div>
    </div>
  );
}

function DevelopmentNotice() {
  return (
    <div className="py-8 sm:py-10">
      <div className="mb-10 h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      <p className="text-xs font-medium uppercase tracking-[0.42em] text-warp-magenta/90">
        Authenticated
      </p>
      <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.06em] text-white sm:text-5xl">
        WARP TECHNO is currently under development.
      </h2>
      <p className="mt-6 text-lg leading-8 text-warp-muted">Full experience coming soon.</p>
      <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-warp-cyan/30 to-transparent" />
    </div>
  );
}

function LoginForm({ email, error, onEmailChange, onPasswordChange, onSubmit, password }) {
  return (
    <form onSubmit={onSubmit} className="space-y-7">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.42em] text-warp-magenta/90">
          Local access
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-[-0.06em] text-white">
          Enter the signal.
        </h2>
        <p className="mt-4 text-sm leading-7 text-warp-muted">
          Use the issued WARP credentials to unlock the current development notice.
        </p>
      </div>

      <label className="block" htmlFor="warp-email">
        <span className="mb-3 block text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-warp-muted">
          Email
        </span>
        <input
          autoComplete="email"
          className="warp-input"
          id="warp-email"
          onChange={(event) => onEmailChange(event.target.value)}
          placeholder="test@warp.sk"
          required
          type="email"
          value={email}
        />
      </label>

      <label className="block" htmlFor="warp-password">
        <span className="mb-3 block text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-warp-muted">
          Password
        </span>
        <input
          autoComplete="current-password"
          className="warp-input"
          id="warp-password"
          onChange={(event) => onPasswordChange(event.target.value)}
          placeholder="Private key"
          required
          type="password"
          value={password}
        />
      </label>

      {error ? (
        <p
          className="rounded-2xl border border-warp-magenta/25 bg-warp-magenta/10 px-4 py-3 text-sm leading-6 text-[#ffd7ee]"
          role="alert"
        >
          {error}
        </p>
      ) : null}

      <button type="submit" className="warp-button group w-full">
        <span>Access preview</span>
        <span className="h-px w-12 bg-white/55 transition group-hover:w-16" />
      </button>
    </form>
  );
}
