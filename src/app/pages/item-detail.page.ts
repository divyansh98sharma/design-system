import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { findItem, getDetailTabs, getItemDetailContent, getItemRoutePath, getItems, sectionMap } from '../site-content';

@Component({
  standalone: true,
  selector: 'app-item-detail-page',
  imports: [RouterLink],
  template: `
    @if (item()) {
      <a class="back" [routerLink]="'/' + sectionKey">← Back to {{ section.title }}</a>

      <header class="header">
        <h1>{{ item()?.name }}</h1>
        @if (item()?.status) {
          <span class="status" [class]="'status status-' + item()!.status!.toLowerCase().replace(' ', '-')">{{ item()?.status }}</span>
        }
      </header>

      <div class="page-layout">
        <aside class="side-nav">
          <h3>{{ section.title }}</h3>
          <ul>
            @for (entry of sectionItems; track entry.slug) {
              <li>
                <a [routerLink]="itemPath(entry.name)" [class.active]="entry.slug === item()!.slug">{{ entry.name }}</a>
              </li>
            }
          </ul>
        </aside>

        <section>
          @if (detailContent(); as detail) {
            <article class="overview-card">
              <h2>Overview</h2>
              <p>{{ detail.summary }}</p>
            </article>

            <div class="detail-grid">
              <article class="detail-card">
                <h3>Responsibilities</h3>
                <ul>
                  @for (point of detail.responsibilities; track point) {
                    <li>{{ point }}</li>
                  }
                </ul>
              </article>
              <article class="detail-card">
                <h3>Implementation checklist</h3>
                <ul>
                  @for (point of detail.implementation; track point) {
                    <li>{{ point }}</li>
                  }
                </ul>
              </article>
            </div>
          }

          <nav class="tabs" aria-label="Detail tabs">
            @for (tab of tabs; track tab.id) {
              <button type="button" (click)="activeTab.set(tab.id)" [class.active]="tab.id === activeTab()">{{ tab.label }}</button>
            }
          </nav>

          @for (tab of tabs; track tab.id) {
            @if (tab.id === activeTab()) {
              <article class="tab-panel">
                <h2>{{ tab.label }}</h2>
                <ul>
                  @for (point of tab.bullets; track point) {
                    <li>{{ point }}</li>
                  }
                </ul>
              </article>
            }
          }
        </section>
      </div>
    } @else {
      <h1>Page not found</h1>
    }
  `,
  styles: `
    .back { color: #8fb8ff; display: inline-block; font-size: 0.94rem; margin-bottom: 0.9rem; text-decoration: none; }
    .header { margin-bottom: 1.1rem; }
    h1 { color: #dfe1e6; font-size: clamp(2.1rem, 4.6vw, 3rem); margin: 0; }

    .status {
      border-radius: 999px;
      display: inline-block;
      font-size: 0.72rem;
      font-weight: 700;
      margin-top: 0.6rem;
      padding: 0.08rem 0.4rem;
      text-transform: uppercase;
    }

    .status-beta, .status-early-access { background: #253858; border: 1px solid #4c78d0; color: #9fc1ff; }
    .status-caution { background: #3a2f1f; border: 1px solid #a37a3f; color: #f6d7a3; }
    .status-deprecated { background: #3d2424; border: 1px solid #a15b5b; color: #ffb3b3; }

    .page-layout { display: grid; gap: 1rem; grid-template-columns: 260px 1fr; }

    .side-nav {
      background: #1b2029;
      border: 1px solid #313744;
      border-radius: 0.65rem;
      max-height: 68vh;
      overflow: auto;
      padding: 0.85rem;
    }

    .side-nav h3 { color: #dfe1e6; font-size: 0.88rem; letter-spacing: 0.03em; margin: 0 0 0.5rem; text-transform: uppercase; }
    .side-nav ul { list-style: none; margin: 0; padding: 0; }
    .side-nav li { border-top: 1px solid #2b3140; }
    .side-nav li:first-child { border-top: 0; }

    .side-nav a {
      color: #8f9bb3;
      display: block;
      font-size: 0.94rem;
      padding: 0.44rem 0.14rem;
      text-decoration: none;
    }

    .side-nav a.active { color: #79a6f6; font-weight: 700; }

    .overview-card {
      background: #1b2029;
      border: 1px solid #313744;
      border-radius: 0.65rem;
      margin-bottom: 0.8rem;
      padding: 0.95rem;
    }

    .overview-card h2 {
      color: #dfe1e6;
      font-size: 1.22rem;
      margin: 0 0 0.45rem;
    }

    .overview-card p {
      color: #c7cedb;
      font-size: 1rem;
      line-height: 1.65;
      margin: 0;
    }

    .detail-grid {
      display: grid;
      gap: 0.8rem;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      margin-bottom: 0.95rem;
    }

    .detail-card {
      background: #1b2029;
      border: 1px solid #313744;
      border-radius: 0.65rem;
      padding: 0.9rem;
    }

    .detail-card h3 {
      color: #dfe1e6;
      font-size: 1rem;
      margin: 0 0 0.45rem;
    }

    .detail-card ul {
      color: #aeb6c4;
      font-size: 0.95rem;
      line-height: 1.65;
      margin: 0;
      padding-left: 1.15rem;
    }

    .tabs {
      align-items: center;
      border-bottom: 1px solid #2b3140;
      display: flex;
      gap: 1rem;
      margin: 0 0 0.85rem;
      overflow-x: auto;
    }

    .tabs button {
      background: none;
      border: 0;
      border-bottom: 2px solid transparent;
      color: #8f9bb3;
      cursor: pointer;
      font-size: 0.94rem;
      font-weight: 600;
      padding: 0 0 0.55rem;
      white-space: nowrap;
    }

    .tabs button.active {
      border-color: #79a6f6;
      color: #79a6f6;
    }

    .tab-panel {
      background: #1b2029;
      border: 1px solid #313744;
      border-radius: 0.65rem;
      padding: 0.95rem;
    }

    .tab-panel h2 { color: #dfe1e6; font-size: 1.12rem; margin: 0 0 0.55rem; }
    .tab-panel ul { color: #aeb6c4; line-height: 1.7; margin: 0; padding-left: 1.15rem; font-size: 0.98rem; }

    @media (max-width: 980px) {
      .page-layout { grid-template-columns: 1fr; }
      .detail-grid { grid-template-columns: 1fr; }
    }
  `,
})
export class ItemDetailPage {
  private readonly route = inject(ActivatedRoute);
  readonly sectionKey = this.route.snapshot.data['sectionKey'] as string;
  readonly section = sectionMap[this.sectionKey];
  readonly sectionItems = getItems(this.sectionKey);

  readonly item = computed(() => findItem(this.sectionKey, this.route.snapshot.paramMap.get('item') ?? ''));
  readonly detailContent = computed(() => (this.item() ? getItemDetailContent(this.sectionKey, this.item()!) : null));
  readonly tabs = this.item() ? getDetailTabs(this.sectionKey, this.item()!.name) : [];
  readonly activeTab = signal(this.tabs[0]?.id ?? '');

  itemPath(itemName: string): string {
    return getItemRoutePath(this.sectionKey, itemName);
  }
}
