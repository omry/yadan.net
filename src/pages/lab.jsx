import React from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './lab.module.css';

export default function Lab() {
  const duoStandUrl = useBaseUrl('/lab/duo-stand/');
  const airportLabUrl = useBaseUrl('/lab/airport-time-space/');
  return (
    <Layout title="Lab" description="Design studies and interactive experiments from Omry Yadan.">
      <main className={styles.main}>
        <h1>Lab</h1>
        <article className={styles.experiment}>
          <h2>One Tap — Designing a Better Phone Stand</h2>
          <p>
            My phone stand worked fine until I opened my Duo. A tap on the far
            edge could tip the whole thing sideways. Here’s the stand I want to
            build to fix that.
          </p>
          <a className="button button--primary" href={duoStandUrl}>
            Watch the film
          </a>
        </article>
        <article className={styles.experiment}>
          <h2>Airport Time / Space</h2>
          <p>
            Reconstruct a 3D shape using only flight times between airports.
            Compare real nonstop schedules with synthetic sphere and flat-plane
            experiments, or import your own CSV.
          </p>
          <a className="button button--primary" href={airportLabUrl}>
            Open experiment
          </a>
        </article>
      </main>
    </Layout>
  );
}
