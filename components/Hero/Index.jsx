import Navbar from "./Navbar";
import CounterContainer from "./CounterContainer";
import Purpulebutton from "../shared/Purpulebutton";
import Tilt from "react-parallax-tilt";
import Typewriter from "typewriter-effect";
import WarpLogo from "../shared/WarpLogo";

const COUNTDOWN_DEADLINE = new Date("2026-09-15T00:00:00Z").getTime();

const Hero = ({
  email,
  error,
  isAuthenticated,
  onEmailChange,
  onLogin,
  onPasswordChange,
  password,
}) => {
  return (
    <section id="home" className="min-h-screen hero-bg warp-dark-scene">
      <div className="warp-bg-noise" aria-hidden="true" />
      <div className="section-container relative z-10 pb-20 md:pb-24">
        <Navbar />
        <div className="relative flex flex-col gap-14 py-16 lg:gap-12 lg:py-20 2xl:py-28">
          <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-8">
            <div className="flex flex-col gap-7 flex-1 lg:pl-12 text-qiskit-white">
              {isAuthenticated ? (
                <AuthenticatedMessage />
              ) : (
                <LoginIntro
                  email={email}
                  error={error}
                  onEmailChange={onEmailChange}
                  onLogin={onLogin}
                  onPasswordChange={onPasswordChange}
                  password={password}
                />
              )}
            </div>

            <div className="flex-1 order-first lg:order-last">
              <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} glareEnable glareMaxOpacity={0.12}>
                <div className="warp-hero-logo-shell">
                  <WarpLogo variant="hero" />
                </div>
              </Tilt>
            </div>
          </div>

          <CounterContainer countDownLimit={COUNTDOWN_DEADLINE} />
        </div>
      </div>
    </section>
  );
};

function LoginIntro({ email, error, onEmailChange, onLogin, onPasswordChange, password }) {
  return (
    <>
      <p className="warp-eyebrow">Private event signal</p>
      <h1 className="font-bold text-center lg:text-left text-5xl lg:text-7xl 2xl:text-8xl leading-[0.95] tracking-[-0.06em]">
        <Typewriter
          options={{
            strings: ["WARP TECHNO"],
            autoStart: true,
            loop: true,
          }}
        />
      </h1>
      <p className="font-medium text-center lg:text-left leading-[2rem] lg:text-2xl 2xl:text-4xl 2xl:leading-[2.875rem] text-white/78">
        Private techno signal access.
      </p>
      <form className="warp-template-login" onSubmit={onLogin}>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span>Email</span>
            <input
              autoComplete="email"
              onChange={(event) => onEmailChange(event.target.value)}
              placeholder="test@warp.sk"
              required
              type="email"
              value={email}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span>Password</span>
            <input
              autoComplete="current-password"
              onChange={(event) => onPasswordChange(event.target.value)}
              placeholder="test2011"
              required
              type="password"
              value={password}
            />
          </label>
        </div>
        {error ? <p className="warp-template-login__error" role="alert">{error}</p> : null}
        <div className="flex justify-center lg:justify-start">
          <Purpulebutton title="Enter Preview" type="submit" />
        </div>
      </form>
    </>
  );
}

function AuthenticatedMessage() {
  return (
    <div className="flex flex-col gap-7">
      <p className="warp-eyebrow">Authenticated</p>
      <h1 className="font-bold text-center lg:text-left text-5xl lg:text-7xl 2xl:text-8xl leading-[0.95] tracking-[-0.06em]">
        WARP TECHNO is currently under development.
      </h1>
      <p className="font-medium text-center lg:text-left leading-[2rem] lg:text-2xl 2xl:text-4xl 2xl:leading-[2.875rem] text-white/78">
        Full experience coming soon.
      </p>
    </div>
  );
}

export default Hero;
