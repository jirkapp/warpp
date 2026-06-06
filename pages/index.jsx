import Head from "next/head";
import WarpTechnoPreview from "../components/WarpTechnoPreview";

export default function Home() {
  return (
    <>
      <Head>
        <title>WARP TECHNO</title>
        <meta
          name="description"
          content="WARP TECHNO is a premium dark underground techno experience currently under development."
        />
        <meta name="theme-color" content="#050507" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>

      <WarpTechnoPreview />
    </>
  );
}
