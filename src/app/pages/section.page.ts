import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { getItemRoutePath, sectionMap } from '../site-content';

@Component({
  standalone: true,
  selector: 'app-section-page',
  imports: [RouterLink],
  template: `
    @if (section) {
      <header class="section-header">
        <h1>{{ section.title }}</h1>
        <p>{{ section.intro }}</p>
      </header>

      <div class="groups">
        @for (group of section.groups; track group.title) {
          <section class="panel">
            <h2>{{ group.title }}</h2>
            <ul>
              @for (item of group.items; track item.name) {
                <li>
                  <a [routerLink]="toItemPath(item.name)">{{ item.name }}</a>
                  @if (item.status) {
                    <span class="status" [class]="'status status-' + item.status.toLowerCase().replace(' ', '-')">{{ item.status }}</span>
                  }
                </li>
              }
            </ul>
          </section>
        }
      </div>
    } @else {
      <h1>Section not found</h1>
    }
  `,
  styles: `
    .section-header h1 {
      color: #dfe1e6;
      font-size: clamp(2.25rem, 4.8vw, 3.2rem);
      margin: 0;
    }

    .section-header p {
      color: #b3bac5;
      font-size: 1.05rem;
      line-height: 1.6;
      margin-top: 0.65rem;
      max-width: 62ch;
    }

    .groups {
      display: grid;
      gap: 0.8rem;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      margin-top: 1rem;
    }

    .panel {
      background: #1b2029;
      border: 1px solid #313744;
      border-radius: 0.65rem;
      padding: 0.8rem;
    }

    .panel h2 {
      color: #dfe1e6;
      margin: 0 0 0.6rem;
      font-size: 1rem;
    }

    ul { list-style: none; margin: 0; padding: 0; }

    li {
      align-items: center;
      border-top: 1px solid #2b3140;
      display: flex;
      justify-content: space-between;
      gap: 0.45rem;
      padding: 0.42rem 0;
    }

    li:first-child { border-top: 0; padding-top: 0; }

    li a {
      color: #9fc1ff;
      font-size: 0.86rem;
      font-weight: 600;
      text-decoration: none;
    }

    .status {
      border-radius: 999px;
      font-size: 0.62rem;
      font-weight: 700;
      letter-spacing: 0.02em;
      padding: 0.05rem 0.32rem;
      text-transform: uppercase;
      white-space: nowrap;
    }

    .status-beta, .status-early-access { background: #253858; border: 1px solid #4c78d0; color: #9fc1ff; }
    .status-caution { background: #3a2f1f; border: 1px solid #a37a3f; color: #f6d7a3; }
    .status-deprecated { background: #3d2424; border: 1px solid #a15b5b; color: #ffb3b3; }
  `,
})
export class SectionPage {
  private readonly route = inject(ActivatedRoute);
  readonly section = sectionMap[this.route.snapshot.data['key'] as keyof typeof sectionMap];

  toItemPath(itemName: string): string {
    return getItemRoutePath(this.section.key, itemName);
  }
}
