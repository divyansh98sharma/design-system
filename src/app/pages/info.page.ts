import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-info-page',
  template: `
    <header>
      <p class="label">Guide</p>
      <h1>{{ title }}</h1>
      <p class="intro">{{ intro }}</p>
    </header>

    <section class="panel">
      <h2>Overview</h2>
      <ul>
        @for (item of points; track item) {
          <li>{{ item }}</li>
        }
      </ul>
    </section>
  `,
  styles: `
    .label {
      color: #0c66e4;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.08em;
      margin: 0;
      text-transform: uppercase;
    }

    h1 {
      font-size: clamp(30px, 4vw, 42px);
      margin: 4px 0 0;
    }

    .intro {
      color: #44546f;
      font-size: 16px;
      line-height: 1.5;
      margin: 10px 0 0;
      max-width: 760px;
    }

    .panel {
      background: #fff;
      border: 1px solid #dfe1e6;
      border-radius: 12px;
      margin-top: 18px;
      padding: 14px;
    }

    h2 {
      margin: 0 0 10px;
      font-size: 20px;
    }

    ul {
      margin: 0;
      padding-left: 20px;
      color: #253858;
      line-height: 1.55;
    }
  `,
})
export class InfoPage {
  private readonly route = inject(ActivatedRoute);

  readonly title = this.route.snapshot.data['title'] as string;
  readonly intro = this.route.snapshot.data['intro'] as string;
  readonly points = this.route.snapshot.data['points'] as string[];
}
