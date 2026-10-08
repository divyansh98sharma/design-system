import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-foundations-overview-page',
  imports: [RouterLink],
  template: `
    <section class="hero">
      <div class="hero-copy">
        <h1>Foundations</h1>
        <p>
          Foundations create engaging user experiences. These include our tokens, guidelines, and visual styles:
          color, spacing, typography, and more.
        </p>
      </div>

      <div class="hero-art" aria-hidden="true">
        <span class="hex hex-token">Aa</span>
        <span class="hex hex-grid">▦</span>
        <span class="hex hex-typography">T</span>
        <span class="hex hex-access">◉</span>
      </div>
    </section>

    <section class="block">
      <h2>Design tokens</h2>
      <a class="card" routerLink="/foundations/tokens">
        <div class="media token"></div>
        <div class="body">
          <h3>Tokens</h3>
          <p>Design tokens are the single source of truth to name and store decisions about the user interface.</p>
        </div>
      </a>
    </section>

    <section class="block">
      <h2>Guidelines</h2>
      <div class="grid">
        <a class="card" routerLink="/foundations/accessibility">
          <div class="media accessibility"></div>
          <div class="body">
            <h3>Accessibility</h3>
            <p>Requirements for readable, perceivable, and operable interfaces across products.</p>
          </div>
        </a>
        <a class="card" routerLink="/foundations/content">
          <div class="media content"></div>
          <div class="body">
            <h3>Content</h3>
            <p>Guidance for language, voice, tone, and messaging hierarchy.</p>
          </div>
        </a>
      </div>
    </section>
  `,
  styles: `
    .hero {
      align-items: center;
      display: grid;
      gap: 1.8rem;
      grid-template-columns: minmax(340px, 1fr) 340px;
      margin-bottom: 2.2rem;
      min-height: 220px;
    }

    .hero-copy h1 {
      color: #dfe1e6;
      font-size: clamp(2.2rem, 4.2vw, 3.3rem);
      line-height: 1.08;
      margin: 0;
    }

    .hero-copy p {
      color: #b3bac5;
      font-size: 1.15rem;
      line-height: 1.48;
      margin: 0.8rem 0 0;
      max-width: 56ch;
    }

    .hero-art {
      height: 230px;
      position: relative;
      width: 330px;
    }

    .hex {
      align-items: center;
      clip-path: polygon(25% 6.7%, 75% 6.7%, 100% 50%, 75% 93.3%, 25% 93.3%, 0% 50%);
      color: #f4f5f7;
      display: inline-flex;
      font-size: 2rem;
      font-weight: 700;
      justify-content: center;
      position: absolute;
    }

    .hex-token { background: #7ea838; height: 124px; left: 176px; top: 68px; width: 112px; }
    .hex-grid { background: #595f6c; height: 118px; left: 98px; top: 112px; width: 106px; }
    .hex-typography { background: #e5a92f; height: 112px; left: 58px; top: 34px; width: 102px; }
    .hex-access { background: #8f58d8; height: 126px; left: 182px; top: 0; width: 114px; }

    .block {
      margin-bottom: 2rem;
    }

    .block h2 {
      color: #dfe1e6;
      font-size: 2.2rem;
      margin: 0 0 0.7rem;
    }

    .grid {
      display: grid;
      gap: 0.9rem;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .card {
      background: #1b2029;
      border: 1px solid #313744;
      border-radius: 12px;
      color: inherit;
      display: block;
      max-width: 360px;
      overflow: hidden;
      text-decoration: none;
    }

    .media {
      height: 126px;
      width: 100%;
    }

    .token { background: linear-gradient(135deg, #80a041 0%, #8f58d8 52%, #f0b53f 100%); }
    .accessibility { background: radial-gradient(circle at 35% 40%, #80a041 0, #80a041 22%, #1a202b 24%, #1a202b 100%); }
    .content { background: linear-gradient(140deg, #2b213f 0%, #8f58d8 65%, #e5a92f 100%); }

    .body {
      padding: 0.86rem;
    }

    .body h3 {
      color: #dfe1e6;
      font-size: 1.3rem;
      margin: 0 0 0.35rem;
    }

    .body p {
      color: #aeb6c4;
      font-size: 0.96rem;
      line-height: 1.55;
      margin: 0;
    }

    @media (max-width: 1024px) {
      .hero { grid-template-columns: 1fr; }
      .grid { grid-template-columns: 1fr; }
      .hero-art { width: 100%; }
    }
  `,
})
export class FoundationsOverviewPage {}
