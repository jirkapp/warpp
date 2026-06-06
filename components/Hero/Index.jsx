import Image from "next/image";
import Navbar from "./Navbar";
import Arrow from "../../images/shapes/Arrow.png";
import GDGAlgiers from "../../images/logos/GDGAlgiers-white.png";
import CounterContainer from "./CounterContainer";
import Maqam from "../../images/shapes/MaqamWhite.png";
import Atom from "../../images/shapes/atomWhite.png";
import Globe from "../../images/shapes/globe.png";
import Computer from "../../images/shapes/computerWhite.png";
import Purpulebutton from "../shared/Purpulebutton";
import Tilt from "react-parallax-tilt";
import Typewriter from "typewriter-effect";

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
    <section id="home" className="min-h-screen hero-bg">
      <div className="section-container pb-24 md:pb-0">
        <Navbar />
        <div className="flex flex-col gap-16 lg:gap-0 relative">
          <div className="w-12 h-12 absolute top-1/4 left-4 lg:top-4 lg:left-4">
            <Image src={Atom} alt="Decorative WARP atom" />
          </div>
          <div className="w-12 h-12 absolute top-12 left-[90%] lg:top-4 lg:left-1/4">
            <Image src={Globe} alt="Decorative WARP globe" />
          </div>
          <div className="hidden lg:block w-16 h-16 absolute top-4 right-16">
            <Image src={Maqam} alt="Decorative WARP shape" />
          </div>
          <div className="flex flex-col lg:flex-row items-center">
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

            <div className="flex-1 pt-20 lg:pt-0 order-first lg:order-last">
              <Tilt>
                <div className="warp-hero-mark" aria-label="WARP TECHNO visual mark">
                  <div className="warp-hero-mark__ring" />
                  <p>WARP</p>
                  <span>TECHNO</span>
                </div>
              </Tilt>
            </div>
          </div>

          <div className="flex items-center">
            <div className="hidden lg:flex warp-community-mark" aria-label="WARP TECHNO">
              <Image src={GDGAlgiers} alt="WARP TECHNO community mark" />
            </div>
            <CounterContainer countDownLimit={1798761600000} />
          </div>

          <div className="w-12 h-12 absolute bottom-16 left-8">
            <Image src={Atom} alt="Decorative WARP atom" />
          </div>
          <div className="hidden lg:block w-12 h-12 absolute bottom-1/4 right-8">
            <Image src={Globe} alt="Decorative WARP globe" />
          </div>
          <div className="hidden lg:block w-12 h-12 absolute bottom-1/4 right-2/4">
            <Image src={Computer} alt="Decorative WARP computer" />
          </div>
        </div>
      </div>
    </section>
  );
};

function LoginIntro({ email, error, onEmailChange, onLogin, onPasswordChange, password }) {
  return (
    <>
      <h1 className="font-bold text-center lg:text-left text-4xl lg:text-6xl 2xl:text-7xl leading-[4.5rem]">
        <Typewriter
          options={{
            strings: ["WARP TECHNO"],
            autoStart: true,
            loop: true,
          }}
        />
      </h1>
      <p className="font-medium text-center lg:text-left leading-[2rem] lg:text-2xl 2xl:text-4xl 2xl:leading-[2.875rem]">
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
        <div className="flex items-end">
          <div className="relative h-[67px] bounce w-[67px] 2xl:w-[101px] 2xl:h-[114px]">
            <Image src={Arrow} alt="Arrow pointing to access button" layout="fill" />
          </div>
          <div className="mb-[-50px] 2xl:mb-[-110px]">
            <Purpulebutton title="Enter Preview" type="submit" />
          </div>
        </div>
      </form>
    </>
  );
}

function AuthenticatedMessage() {
  return (
    <div className="flex flex-col gap-7">
      <h1 className="font-bold text-center lg:text-left text-4xl lg:text-6xl 2xl:text-7xl leading-[4.5rem]">
        WARP TECHNO is currently under development.
      </h1>
      <p className="font-medium text-center lg:text-left leading-[2rem] lg:text-2xl 2xl:text-4xl 2xl:leading-[2.875rem]">
        Full experience coming soon.
      </p>
    </div>
  );
}

export default Hero;
