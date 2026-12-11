import Head from "next/head";
import { OldVersionButton } from "../components/old-version-button/old-version-button.js";
import { Notebook } from "../components/notebook/notebook.js";
import { TopLinks } from "../components/top-links/top-links.js";

export default function Home() {
  return (
    <>
      <Head>
        <title>João Pedro | Portfólio</title>
      </Head>

      <style jsx global>{`
        html,
        body {
          height: 100%;
        }

        body {
          margin: 0;
          background: #272221;
          overflow-x: clip;
        }
      `}</style>

      <OldVersionButton />
      <TopLinks />
      <Notebook />
    </>
  );
}
