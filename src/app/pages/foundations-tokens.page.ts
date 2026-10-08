import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-foundations-tokens-page',
  imports: [RouterLink],
  template: `
    <header class="hero">
      <h1>Foundations</h1>
      <p>
        Foundations create engaging user experiences. These include tokens, guidelines, and visual styles:
        color, spacing, typography, and more.
      </p>
    </header>

    <section class="section-block">
      <h2>Design tokens</h2>
      <a class="card" routerLink="/components/tokens/all-tokens">
        <div class="media token"></div>
        <div class="body">
          <h3>Tokens</h3>
          <p>Design tokens are the single source of truth to name and store decisions about the user interface.</p>
        </div>
      </a>
    </section>

    <section class="section-block">
      <h2>Guidelines</h2>
      <div class="grid">
        <article class="card">
          <div class="media guid-a"></div>
          <div class="body">
            <h3>Accessibility</h3>
            <p>Requirements for readable, perceivable, and operable interfaces.</p>
          </div>
        </article>
        <article class="card">
          <div class="media guid-b"></div>
          <div class="body">
            <h3>Content</h3>
            <p>Voice, tone, and structured content guidance for product experiences.</p>
          </div>
        </article>
      </div>
    </section>
  `,
  styles: `
    .hero h1 {
      color: #dfe1e6;
      font-size: clamp(2.3rem, 4.8vw, 3.3rem);
      margin: 0;
    }

    .hero p {
      color: #b3bac5;
      font-size: 1.08rem;
      line-height: 1.6;
      margin: 0.65rem 0 1.1rem;
      max-width: 62ch;
    }

    .section-block {
      margin-top: 1.1rem;
    }

    .section-block h2 {
      color: #dfe1e6;
      font-size: 2rem;
      margin: 0 0 0.75rem;
    }

    .grid {
      display: grid;
      gap: 0.8rem;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .card {
      background: #1b2029;
      border: 1px solid #313744;
      border-radius: 0.65rem;
      color: inherit;
      display: block;
      overflow: hidden;
      text-decoration: none;
    }

    .media {
      height: 124px;
      width: 100%;
    }

    .token { background: linear-gradient(140deg, #80a041 0%, #8f58d8 52%, #e5a92f 100%); }
    .guid-a { background: linear-gradient(140deg, #202737 0%, #80a041 100%); }
    .guid-b { background: linear-gradient(140deg, #202737 0%, #8f58d8 100%); }

    .body {
      padding: 0.85rem;
    }

    .body h3 {
      color: #dfe1e6;
      font-size: 1.2rem;
      margin: 0 0 0.35rem;
    }

    .body p {
      color: #aeb6c4;
      font-size: 0.96rem;
      line-height: 1.55;
      margin: 0;
    }

    @media (max-width: 860px) {
      .grid { grid-template-columns: 1fr; }
    }
  `,
})
export class FoundationsTokensPage {}
