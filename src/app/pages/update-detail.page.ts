import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { updates } from '../site-content';

@Component({
  standalone: true,
  selector: 'app-update-detail-page',
  imports: [RouterLink],
  template: `
    @if (item) {
      <a routerLink="/whats-new" class="back">← Back to What’s new</a>
      <header>
        <span class="tag">{{ item.kind }}</span>
        <time>{{ item.date }} · {{ item.readTime }}</time>
        <h1>{{ item.title }}</h1>
        <p>{{ item.summary }}</p>
      </header>

      <section class="content">
        <h2>Article notes</h2>
        <ul>
          <li>Summary and key implementation details for this update.</li>
          <li>Adoption guidance for design and engineering teams.</li>
          <li>Related component and foundation updates to review before rollout.</li>
        </ul>
      </section>
    } @else {
      <h1>Update not found</h1>
      <a routerLink="/whats-new">Return to releases</a>
    }
  `,
  styles: `
    .back {
      color: #8fb8ff;
      display: inline-block;
      font-size: 0.85rem;
      margin-bottom: 0.8rem;
      text-decoration: none;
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
      margin-left: 0.45rem;
      font-size: 0.78rem;
    }

    h1 {
      color: #dfe1e6;
      font-size: clamp(2.2rem, 4.8vw, 3rem);
      line-height: 1.1;
      margin: 0.6rem 0;
      max-width: 24ch;
    }

    header p {
      color: #aeb6c4;
      font-size: 1rem;
      line-height: 1.6;
      margin: 0;
      max-width: 62ch;
    }

    .content {
      background: #1b2029;
      border: 1px solid #313744;
      border-radius: 0.65rem;
      margin-top: 1rem;
      padding: 0.8rem;
    }

    .content h2 {
      color: #dfe1e6;
      margin: 0 0 0.55rem;
      font-size: 1.1rem;
    }

    .content ul {
      margin: 0;
      padding-left: 1.1rem;
      color: #aeb6c4;
      line-height: 1.6;
      font-size: 0.9rem;
    }
  `,
})
export class UpdateDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly slug = this.route.snapshot.paramMap.get('slug');

  readonly item = updates.find((entry) => entry.slug === this.slug);
}
