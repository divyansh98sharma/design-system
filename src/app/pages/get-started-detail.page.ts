import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

type GetStartedPageKey = 'atlassians' | 'about-atlassian-design-system';

const pageContent: Record<GetStartedPageKey, { title: string; intro: string; sections: { heading: string; points: string[] }[] }> = {
  atlassians: {
    title: 'Design at Atlassian',
    intro: 'How Atlassian teams collaborate across disciplines to build coherent product experiences.',
    sections: [
      {
        heading: 'Principles',
        points: [
          'Start with user needs and measurable outcomes.',
          'Balance consistency with product-specific context.',
          'Ship iteratively while preserving accessibility and quality.',
        ],
      },
      {
        heading: 'How teams work',
        points: [
          'Design, content, and engineering define requirements together.',
          'System standards guide component choices, spacing, and typography.',
          'Review checkpoints ensure patterns remain reusable and maintainable.',
        ],
      },
      {
        heading: 'Design delivery',
        points: [
          'Figma libraries and tokens provide shared foundations.',
          'Components and patterns reduce implementation drift.',
          'Release phases communicate readiness and adoption risk.',
        ],
      },
    ],
  },
  'about-atlassian-design-system': {
    title: 'About the Atlassian Design System',
    intro: 'The design system aligns design and code to create predictable, accessible, and scalable user interfaces.',
    sections: [
      {
        heading: 'What it includes',
        points: [
          'Foundations for tokens, typography, color, spacing, and accessibility.',
          'Reusable components and patterns with implementation guidance.',
          'Tooling for linting, documentation, and design-library adoption.',
        ],
      },
      {
        heading: 'Why teams use it',
        points: [
          'Speeds up delivery with proven building blocks.',
          'Improves quality through shared standards and governance.',
          'Reduces rework by keeping design and code in sync.',
        ],
      },
      {
        heading: 'How to adopt',
        points: [
          'Start with core foundations and high-impact components.',
          'Migrate to semantic tokens before local visual customization.',
          'Use release-phase guidance to plan rollout and dependency updates.',
        ],
      },
    ],
  },
};

@Component({
  standalone: true,
  selector: 'app-get-started-detail-page',
  template: `
    <header class="header">
      <h1>{{ content().title }}</h1>
      <p>{{ content().intro }}</p>
    </header>

    <section class="grid">
      @for (section of content().sections; track section.heading) {
        <article class="panel">
          <h2>{{ section.heading }}</h2>
          <ul>
            @for (point of section.points; track point) {
              <li>{{ point }}</li>
            }
          </ul>
        </article>
      }
    </section>
  `,
  styles: `
    .header h1 {
      color: #dfe1e6;
      font-size: clamp(2.3rem, 4.8vw, 3.2rem);
      margin: 0;
    }

    .header p {
      color: #b3bac5;
      font-size: 1.05rem;
      line-height: 1.6;
      margin: 0.65rem 0 1rem;
      max-width: 64ch;
    }

    .grid {
      display: grid;
      gap: 0.8rem;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    }

    .panel {
      background: #1b2029;
      border: 1px solid #313744;
      border-radius: 0.65rem;
      padding: 0.85rem;
    }

    .panel h2 {
      color: #dfe1e6;
      font-size: 1.15rem;
      margin: 0 0 0.45rem;
    }

    .panel ul {
      color: #aeb6c4;
      font-size: 0.95rem;
      line-height: 1.6;
      margin: 0;
      padding-left: 1.1rem;
    }
  `,
})
export class GetStartedDetailPage {
  private readonly route = inject(ActivatedRoute);
  readonly content = computed(() => {
    const key = this.route.snapshot.data['pageKey'] as GetStartedPageKey;
    return pageContent[key] ?? pageContent['about-atlassian-design-system'];
  });
}
