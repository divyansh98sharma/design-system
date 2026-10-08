import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { sectionCards } from '../site-content';

@Component({
  standalone: true,
  selector: 'app-home-page',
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
        <span class="hex hex-a"></span>
        <span class="hex hex-b"></span>
        <span class="hex hex-c"></span>
        <span class="hex hex-d"></span>
      </div>
    </section>

    <section class="section-block">
      <h2>Design tokens</h2>
      <div class="card-grid">
        <a routerLink="/foundations/tokens" class="card">
          <div class="media"></div>
          <div class="body">
            <h3>Tokens</h3>
            <p>Design tokens are the single source of truth to name and store decisions about the user interface.</p>
          </div>
        </a>
      </div>
    </section>

    <section class="section-block">
      <h2>Guidelines</h2>
      <div class="grid">
        @for (section of cards; track section.key) {
          <article class="tile">
            <h3>{{ section.title }}</h3>
            <p>{{ section.intro }}</p>
            <a [routerLink]="'/' + section.key">Open</a>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }

    .hero {
      align-items: center;
      display: grid;
      gap: 2rem;
      grid-template-columns: minmax(260px, 1fr) 280px;
      margin-bottom: 2rem;
      min-height: 220px;
      padding-top: 0.25rem;
    }

    .hero-copy h1 {
      color: #dfe1e6;
      font-size: clamp(2.4rem, 4.9vw, 3.5rem);
      line-height: 1.05;
      margin: 0;
    }

    .hero-copy p {
      color: #b3bac5;
      font-size: 1.35rem;
      line-height: 1.45;
      margin: 0.9rem 0 0;
      max-width: 56ch;
    }

    .hero-art {
      height: 210px;
      position: relative;
      width: 280px;
    }

    .hex {
      clip-path: polygon(25% 6.7%, 75% 6.7%, 100% 50%, 75% 93.3%, 25% 93.3%, 0% 50%);
      display: block;
      position: absolute;
    }

    .hex-a { background: #e5a92f; height: 116px; left: 26px; top: 20px; width: 100px; }
    .hex-b { background: #8f58d8; height: 125px; left: 140px; top: 0; width: 110px; }
    .hex-c { background: #7ea838; height: 120px; left: 152px; top: 88px; width: 108px; }
    .hex-d { background: #606570; height: 120px; left: 72px; top: 95px; width: 110px; }

    .section-block { margin-bottom: 2rem; }

    .section-block h2 {
      color: #dfe1e6;
      font-size: 2.5rem;
      margin: 0 0 0.75rem;
    }

    .card-grid { display: grid; gap: 0.8rem; grid-template-columns: 240px; }

    .card {
      background: #1b2029;
      border: 1px solid #313744;
      border-radius: 0.5rem;
      color: inherit;
      overflow: hidden;
      text-decoration: none;
    }

    .card .media {
      background: linear-gradient(135deg, #89a3ff 0%, #6f3bd2 40%, #f1b440 100%);
      height: 96px;
    }

    .card .body { padding: 0.75rem; }

    .card h3 {
      color: #dfe1e6;
      font-size: 1.3rem;
      margin: 0 0 0.35rem;
    }

    .card p {
      color: #aeb6c4;
      font-size: 1rem;
      line-height: 1.5;
      margin: 0;
    }

    .grid {
      display: grid;
      gap: 0.8rem;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    }

    .tile {
      background: #1b2029;
      border: 1px solid #313744;
      border-radius: 0.5rem;
      padding: 0.8rem;
    }

    .tile h3 {
      color: #dfe1e6;
      font-size: 1.2rem;
      margin: 0 0 0.4rem;
    }

    .tile p {
      color: #aeb6c4;
      font-size: 0.95rem;
      line-height: 1.5;
      margin: 0 0 0.45rem;
    }

    .tile a {
      color: #8fb8ff;
      font-size: 0.9rem;
      font-weight: 700;
      text-decoration: none;
    }

    @media (max-width: 980px) {
      .hero { grid-template-columns: 1fr; }
      .hero-copy p { font-size: 1.1rem; }
      .section-block h2 { font-size: 2rem; }
    }
  `,
})
export class HomePage {
  readonly cards = sectionCards;
}
