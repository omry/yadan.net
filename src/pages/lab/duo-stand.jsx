import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import VideoPlayer from '@site/src/components/VideoPlayer';
import styles from '../lab.module.css';

const title = 'One Tap — Designing a Better Phone Stand';
const film = '/omegaflow-videos/duo-stand';

const poster = `https://yadan.net${film}/poster.jpg`;
const posterAlt = 'A folding phone stand with a smiling aluminum robot face above the phone.';

export default function DuoStand() {
  return (
    <Layout
      title={title}
      description="A folding phone stand designed around a single test. Can I tap the far corner of an open Duo without tipping it over?">
      <Head>
        <meta property="og:image" content={poster} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1920" />
        <meta property="og:image:height" content="1080" />
        <meta property="og:image:alt" content={posterAlt} />
        <meta name="twitter:image" content={poster} />
        <meta name="twitter:image:alt" content={posterAlt} />
      </Head>
      <main className={`${styles.main} ${styles.film}`}>
        <Link to="/lab/">← Lab</Link>
        <h1>{title}</h1>
        <p>
          I want to edit code on one half of my Duo and see the result on the
          other. With my old stand, tapping the far corner could tip the whole
          thing over.
        </p>
        <VideoPlayer
          title={title}
          player={`${film}/cast-player.html`}
          manifest={`${film}/presentation/recording.presentation.json`}
          layout="wide-browser"
        />
        <p>
          This is a 3D design study with synthetic narration. The first test
          for the physical prototype will be that same tap, with the Duo wide open.
        </p>
      </main>
    </Layout>
  );
}
