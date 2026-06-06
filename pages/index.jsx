import Head from "next/head";
import { useState } from "react";
import Hero from "../components/Hero/Index";

const ACCESS_EMAIL = "test@warp.sk";
const ACCESS_PASSWORD = "test2011";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();

    if (email.trim().toLowerCase() === ACCESS_EMAIL && password === ACCESS_PASSWORD) {
      setIsAuthenticated(true);
      setError("");
      return;
    }

    setError("Access denied. Check your WARP TECHNO credentials.");
  };

  return (
    <>
      <Head>
        <title>WARP TECHNO</title>
        <meta
          name="description"
          content="WARP TECHNO private preview and local access portal."
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>

      <Hero
        email={email}
        error={error}
        isAuthenticated={isAuthenticated}
        onEmailChange={setEmail}
        onLogin={handleLogin}
        onPasswordChange={setPassword}
        password={password}
      />
      <PlaceholderSection
        id="events"
        title="Upcoming Events"
        text="Events will be announced soon."
      />
      <PlaceholderSection id="news" title="Latest News" text="News and updates are coming soon." />
    </>
  );
}

function PlaceholderSection({ id, text, title }) {
  return (
    <section id={id} className="warp-placeholder-section">
      <div className="section-container">
        <div className="warp-placeholder-card">
          <p className="warp-eyebrow">WARP TECHNO</p>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
      </div>
    </section>
  );
}
