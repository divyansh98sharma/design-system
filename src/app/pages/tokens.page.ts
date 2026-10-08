import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

type TokenTab = 'all-tokens' | 'code' | 'examples' | 'changelog';

@Component({
  standalone: true,
  selector: 'app-tokens-page',
  imports: [RouterLink],
  template: `
    <header class="hero">
      <h1>Design tokens</h1>
      <p>Design tokens are the single source of truth to name and store design decisions.</p>

      <nav class="hero-tabs" aria-label="Token page tabs">
        @for (tab of tabs; track tab.id) {
          <a [routerLink]="'/components/tokens/' + tab.id" [class.active]="activeTab() === tab.id">{{ tab.label }}</a>
        }
      </nav>
    </header>

    @if (activeTab() === 'all-tokens') {
      <div class="layout">
        <section class="main-col">
          <h2>All tokens</h2>

          <div class="toolbar">
            <input type="text" placeholder="Search for tokens" />
            <button type="button">Token picker</button>
          </div>

          <div class="filters">
            <button type="button">Filters 1</button>
            <button type="button">JavaScript syntax</button>
            <label><input type="checkbox" /> Exact search</label>
          </div>

          <h3>Border</h3>
          <h4>Width</h4>

          <div class="token-table">
            <div class="head">
              <span>Token and description</span>
              <span>Value</span>
            </div>

            @for (token of borderWidthTokens; track token.name) {
              <article class="row">
                <div>
                  <code>{{ token.name }}</code>
                  <p>{{ token.description }}</p>
                </div>
                <span class="value">{{ token.value }}</span>
              </article>
            }
          </div>
        </section>

        <aside class="toc">
          <h5>Contents</h5>
          @for (item of contents; track item) {
            <a href="#" [class.active]="item === 'All tokens'">{{ item }}</a>
          }
        </aside>
      </div>
    }

    @if (activeTab() === 'code') {
      <section class="code-layout">
        <h2>Code</h2>
        <p>Use semantic tokens in product code so UI updates roll out consistently.</p>

        <article class="code-card">
          <h3>TypeScript</h3>
          <pre><code>import &#123; token &#125; from '@atlaskit/tokens';

const cardStyles = &#123;
  color: token('color.text', '#172b4d'),
  borderRadius: token('radius.small', '3px'),
  borderWidth: token('border.width', '1px'),
  paddingInline: token('space.200', '16px'),
&#125;;</code></pre>
        </article>

        <article class="code-card">
          <h3>CSS variables</h3>
          <pre><code>.card &#123;
  color: var(--ds-text, #172b4d);
  border-color: var(--ds-border, #dfe1e6);
  border-width: var(--ds-border-width, 1px);
  border-radius: var(--ds-radius-100, 3px);
&#125;</code></pre>
        </article>
      </section>
    }

    @if (activeTab() === 'examples') {
      <section class="examples-layout">
        <h2>Examples</h2>
        <p>Token examples below show semantic naming and consistent usage across UI surfaces.</p>

        <div class="example-grid">
          <article class="example-card">
            <h3>Text + Surface</h3>
            <div class="swatch swatch-text"></div>
            <p><code>color.text</code> on <code>color.background.neutral</code></p>
          </article>

          <article class="example-card">
            <h3>Border</h3>
            <div class="swatch swatch-border"></div>
            <p><code>border.width</code> and <code>color.border</code> for default containers.</p>
          </article>

          <article class="example-card">
            <h3>Focus</h3>
            <div class="swatch swatch-focus"></div>
            <p><code>border.width.focused</code> and focus ring token pairing.</p>
          </article>
        </div>
      </section>
    }

    @if (activeTab() === 'changelog') {
      <section class="changelog-layout">
        <h2>Changelog</h2>
        <p>Recent token updates and migration notes.</p>
        @for (entry of changelog; track entry.title) {
          <article class="log-entry">
            <h3>{{ entry.title }}</h3>
            <p class="meta">{{ entry.date }} · {{ entry.kind }}</p>
            <p>{{ entry.summary }}</p>
          </article>
        }
      </section>
    }
  `,
  styles: `
    .hero {
      border-bottom: 1px solid #2b3140;
      margin-bottom: 1.2rem;
      padding-bottom: 0.75rem;
    }

    .hero h1 {
      color: #dfe1e6;
      font-size: clamp(2.2rem, 4.6vw, 3rem);
      margin: 0;
    }

    .hero p {
      color: #b3bac5;
      font-size: 1.02rem;
      line-height: 1.6;
      margin: 0.65rem 0 1.1rem;
      max-width: 60ch;
    }

    .hero-tabs {
      display: flex;
      gap: 1rem;
    }

    .hero-tabs a {
      border-bottom: 2px solid transparent;
      color: #aeb6c4;
      font-size: 0.95rem;
      font-weight: 600;
      padding-bottom: 0.45rem;
      text-decoration: none;
    }

    .hero-tabs a.active {
      border-color: #79a6f6;
      color: #79a6f6;
    }

    .layout {
      display: grid;
      gap: 1.2rem;
      grid-template-columns: minmax(0, 1fr) 220px;
    }

    .main-col h2,
    .code-layout h2,
    .examples-layout h2,
    .changelog-layout h2 {
      color: #dfe1e6;
      font-size: 2rem;
      margin: 0 0 0.7rem;
    }

    .toolbar {
      display: grid;
      gap: 0.6rem;
      grid-template-columns: 1fr auto;
      margin-bottom: 0.5rem;
    }

    .toolbar input,
    .toolbar button,
    .filters button {
      background: #1b2029;
      border: 1px solid #3a4152;
      border-radius: 6px;
      color: #dfe1e6;
      font-size: 0.9rem;
      padding: 0.45rem 0.6rem;
    }

    .filters {
      align-items: center;
      display: flex;
      gap: 0.45rem;
      margin-bottom: 1rem;
    }

    .filters label {
      color: #aeb6c4;
      font-size: 0.84rem;
    }

    h3 {
      color: #dfe1e6;
      font-size: 1.45rem;
      margin: 0.2rem 0 0.2rem;
    }

    h4 {
      color: #dfe1e6;
      font-size: 1.15rem;
      margin: 0 0 0.6rem;
    }

    .token-table {
      border-top: 1px solid #2b3140;
    }

    .head,
    .row {
      align-items: start;
      display: grid;
      gap: 1rem;
      grid-template-columns: 1fr 80px;
    }

    .head {
      color: #aeb6c4;
      font-size: 0.84rem;
      font-weight: 700;
      padding: 0.55rem 0;
    }

    .row {
      border-top: 1px solid #2b3140;
      padding: 0.75rem 0;
    }

    code {
      background: #2a3142;
      border: 1px solid #3a4152;
      border-radius: 4px;
      color: #dfe1e6;
      display: inline-block;
      font-size: 0.76rem;
      font-weight: 700;
      margin-bottom: 0.4rem;
      padding: 0.1rem 0.3rem;
    }

    .row p {
      color: #aeb6c4;
      font-size: 0.92rem;
      line-height: 1.55;
      margin: 0;
      max-width: 74ch;
    }

    .value {
      color: #dfe1e6;
      font-size: 0.9rem;
      font-weight: 700;
      text-align: right;
    }

    .toc {
      border-left: 1px solid #2b3140;
      padding-left: 0.9rem;
    }

    .toc h5 {
      color: #dfe1e6;
      font-size: 0.8rem;
      letter-spacing: 0.02em;
      margin: 0 0 0.5rem;
      text-transform: uppercase;
    }

    .toc a {
      color: #aeb6c4;
      display: block;
      font-size: 0.85rem;
      padding: 0.16rem 0;
      text-decoration: none;
    }

    .toc a.active {
      color: #79a6f6;
      font-weight: 700;
    }

    .code-layout p,
    .examples-layout p,
    .changelog-layout p {
      color: #b3bac5;
      line-height: 1.6;
      margin: 0 0 0.8rem;
    }

    .code-card,
    .example-card,
    .log-entry {
      background: #1b2029;
      border: 1px solid #313744;
      border-radius: 0.65rem;
      margin-bottom: 0.75rem;
      padding: 0.85rem;
    }

    pre {
      margin: 0.45rem 0 0;
      overflow: auto;
    }

    pre code {
      background: #141922;
      border: 1px solid #2b3140;
      color: #c7cedb;
      display: block;
      font-size: 0.84rem;
      line-height: 1.5;
      padding: 0.75rem;
      white-space: pre;
    }

    .example-grid {
      display: grid;
      gap: 0.8rem;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    }

    .swatch {
      background: #202737;
      border: 1px solid #3a4152;
      border-radius: 0.5rem;
      height: 88px;
      margin-bottom: 0.45rem;
      width: 100%;
    }

    .swatch-text { background: linear-gradient(120deg, #10141c 0%, #2a3142 100%); }
    .swatch-border { border-width: 2px; }
    .swatch-focus { box-shadow: 0 0 0 2px #79a6f6 inset; }

    .meta {
      color: #8f9bb3;
      font-size: 0.88rem;
      margin: 0 0 0.35rem;
    }

    @media (max-width: 1080px) {
      .layout { grid-template-columns: 1fr; }
      .toc { border-left: 0; border-top: 1px solid #2b3140; padding: 0.8rem 0 0; }
    }
  `,
})
export class TokensPage {
  private readonly route = inject(ActivatedRoute);

  readonly tabs: { id: TokenTab; label: string }[] = [
    { id: 'all-tokens', label: 'All tokens' },
    { id: 'code', label: 'Code' },
    { id: 'examples', label: 'Examples' },
    { id: 'changelog', label: 'Changelog' },
  ];

  readonly activeTab = signal<TokenTab>('all-tokens');
  readonly contents = [
    'All tokens',
    'Border',
    'Color',
    'Text',
    'Link',
    'Icon',
    'Background',
    'Blanket',
    'Interaction',
    'Skeleton',
    'Chart',
    'Elevation',
    'Surface',
    'Shadow',
    'Font',
    'Heading',
    'Body',
    'Metric',
  ];

  readonly borderWidthTokens = [
    { name: 'border.width', description: 'The default width for all standard component borders and dividers.', value: '1px' },
    { name: 'border.width.selected', description: 'The width used to indicate a selected element, such as an active tab or chosen item.', value: '2px' },
    { name: 'border.width.focused', description: 'The width used for the focus ring on interactive elements.', value: '2px' },
  ];

  readonly changelog = [
    { title: 'Added semantic aliases for surface and text', date: '2025-08-11', kind: 'Minor', summary: 'Expanded semantic aliases for text and background tokens to support refreshed themes.' },
    { title: 'Deprecated legacy border token names', date: '2025-06-26', kind: 'Breaking', summary: 'Legacy border naming remains supported temporarily with a migration window and codemod guidance.' },
    { title: 'Released spacing and elevation improvements', date: '2025-05-14', kind: 'Minor', summary: 'Spacing token alignment and elevation refinements for consistent layering behavior.' },
  ];

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const tab = params.get('tab') as TokenTab | null;
      this.activeTab.set(this.tabs.some((entry) => entry.id === tab) ? (tab as TokenTab) : 'all-tokens');
    });
  }
}
