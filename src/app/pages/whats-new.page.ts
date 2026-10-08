import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { updates } from '../site-content';

@Component({
  standalone: true,
  selector: 'app-whats-new-page',
  imports: [RouterLink],
  template: `
    <header class="header">
      <h1>What’s new</h1>
      <p>Latest releases and deep dives from the design system team.</p>
    </header>

    <div class="timeline">
      @for (item of releaseItems; track item.slug) {
        <article class="release-card">
          <div class="meta-row">
            <span class="tag">{{ item.kind }}</span>
            <time>{{ item.date }} · {{ item.readTime }}</time>
          </div>
          <h2><a [routerLink]="'/whats-new/' + item.slug">{{ item.title }}</a></h2>
          <p>{{ item.summary }}</p>
          <a [routerLink]="'/whats-new/' + item.slug" class="read-more">Read update</a>
        </article>
      }
    </div>
  `,
  styles: `
    .header h1 {
      color: #dfe1e6;
      font-size: clamp(2.2rem, 4.8vw, 3.1rem);
      margin: 0;
    }

    .header p {
      color: #b3bac5;
      font-size: 1rem;
      line-height: 1.6;
      margin: 0.7rem 0 1.1rem;
    }

    .timeline { display: grid; gap: 0.72rem; }

    .release-card {
      background: #1b2029;
      border: 1px solid #313744;
      border-radius: 0.65rem;
      padding: 0.78rem;
    }

    .meta-row {
      align-items: center;
      display: flex;
      gap: 0.45rem;
      margin-bottom: 0.45rem;
    }

    .tag {
      background: #253858;
      border: 1px solid #4c78d0;
      border-radius: 999px;
      color: #9fc1ff;
      font-size: 0.62rem;
      font-weight: 700;
      padding: 0.05rem 0.32rem;
      text-transform: uppercase;
    }

    time {
      color: #8f9bb3;
      font-size: 0.78rem;
    }

    h2 {
      margin: 0 0 0.35rem;
      font-size: 1.2rem;
    }

    h2 a {
      color: #dfe1e6;
      text-decoration: none;
    }

    p {
      color: #aeb6c4;
      font-size: 0.92rem;
      line-height: 1.55;
      margin: 0 0 0.45rem;
    }

    .read-more {
      color: #8fb8ff;
      font-size: 0.84rem;
      font-weight: 700;
      text-decoration: none;
    }
  `,
})
export class WhatsNewPage {
  readonly releaseItems = updates;
}
