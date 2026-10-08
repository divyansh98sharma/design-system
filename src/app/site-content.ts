export interface UpdateItem {
  slug: string;
  title: string;
  date: string;
  kind: 'Release roundup' | 'Feature deep dive';
  readTime: string;
  summary: string;
}

export interface CatalogItem {
  name: string;
  status?: 'Beta' | 'Early Access' | 'Caution' | 'Deprecated';
}

export interface CatalogGroup {
  title: string;
  items: CatalogItem[];
}

export interface SectionContent {
  key: string;
  title: string;
  intro: string;
  sourceUrl: string;
  groups: CatalogGroup[];
}

export interface ResolvedItem {
  slug: string;
  name: string;
  status?: CatalogItem['status'];
  groupTitle: string;
  sectionKey: string;
  sectionTitle: string;
}

export interface DetailTab {
  id: string;
  label: string;
  bullets: string[];
}

export interface ItemDetailContent {
  summary: string;
  responsibilities: string[];
  implementation: string[];
}

export const navItems = [
  { label: "What's new", path: '/whats-new' },
  { label: 'Get started', path: '/get-started' },
  { label: 'Foundations', path: '/foundations' },
  { label: 'Components', path: '/components' },
  { label: 'Patterns', path: '/patterns' },
  { label: 'Tools', path: '/tools' },
  { label: 'Release phases', path: '/release-phases' },
  { label: 'Contact us', path: '/contact-us' },
] as const;

export const updates: UpdateItem[] = [
  {
    slug: 'typography-system-reaches-ga',
    title: 'Typography system reaches General Availability (GA)',
    date: '2025-09-09',
    kind: 'Release roundup',
    readTime: '5 min read',
    summary: 'Atlassian Design System typography moved to GA with legibility and language support updates.',
  },
  {
    slug: 'reinventing-iconography-system',
    title: 'Reinventing our iconography system at scale: the journey behind the screens',
    date: '2025-09-08',
    kind: 'Feature deep dive',
    readTime: '10 min read',
    summary: 'How Atlassian rebuilt iconography for consistency, clarity, and scale across products.',
  },
  {
    slug: 'atlassian-ui-refresh-updates',
    title: 'Atlassian UI refresh updates',
    date: '2025-04-22',
    kind: 'Release roundup',
    readTime: '5 min read',
    summary: 'Guidance on typography, iconography, color, and component updates for the refreshed UI.',
  },
  {
    slug: 'implementing-typography-at-scale',
    title: 'Implementing typography at scale: the journey behind the screens',
    date: '2025-04-10',
    kind: 'Feature deep dive',
    readTime: '5 min read',
    summary: 'A deep dive into how Atlassian modernized typography with minimal disruption.',
  },
  {
    slug: 'typography-and-iconography-updates',
    title: 'Typography and iconography updates',
    date: '2025-03-18',
    kind: 'Release roundup',
    readTime: '5 min read',
    summary: 'Rollup of key typography and iconography updates, migration guidance, and tooling.',
  },
  {
    slug: 'evolving-buttons-and-links',
    title: 'Evolving buttons and links',
    date: '2025-03-18',
    kind: 'Feature deep dive',
    readTime: '5 min read',
    summary: 'How new purpose-built button/link components improved accessibility and performance.',
  },
];

export const sectionMap: Record<string, SectionContent> = {
  'get-started': {
    key: 'get-started',
    title: 'Get started',
    intro: 'Start designing and developing interfaces with foundations, components, standards, and supporting tools.',
    sourceUrl: 'https://atlassian.design/get-started/',
    groups: [
      { title: 'Core tracks', items: [{ name: 'Design' }, { name: 'Develop' }, { name: 'Content design' }] },
      { title: 'Explore and support', items: [{ name: 'About the design system' }, { name: 'Figma libraries' }, { name: 'Contact us' }] },
    ],
  },
  foundations: {
    key: 'foundations',
    title: 'Foundations',
    intro: 'Foundational guidance for tokens, accessibility, content, and core visual style decisions.',
    sourceUrl: 'https://atlassian.design/foundations/',
    groups: [
      {
        title: 'Foundation pages',
        items: [
          { name: 'Tokens' }, { name: 'Accessibility' }, { name: 'Content' }, { name: 'Spacing' }, { name: 'Grid', status: 'Beta' },
          { name: 'Color' }, { name: 'Typography' }, { name: 'Iconography' }, { name: 'Illustrations' }, { name: 'Logos' },
          { name: 'Elevation' }, { name: 'Border', status: 'Beta' }, { name: 'Radius', status: 'Beta' },
        ],
      },
    ],
  },
  components: {
    key: 'components',
    title: 'Components',
    intro: 'Reusable building blocks grouped by interaction intent, including primitives, libraries, and tooling.',
    sourceUrl: 'https://atlassian.design/components/',
    groups: [
      {
        title: 'Forms and input',
        items: [
          { name: 'Button' }, { name: 'Calendar' }, { name: 'Checkbox' }, { name: 'Comment' }, { name: 'Date time picker' },
          { name: 'Dropdown menu' }, { name: 'Focus ring', status: 'Caution' }, { name: 'Form' }, { name: 'Radio' },
          { name: 'Range' }, { name: 'Select' }, { name: 'Text area' }, { name: 'Text field' }, { name: 'Toggle' },
        ],
      },
      {
        title: 'Images and icons',
        items: [
          { name: 'Avatar' }, { name: 'Avatar group' }, { name: 'Icon' }, { name: 'Icon object' },
          { name: 'Image', status: 'Deprecated' }, { name: 'Object', status: 'Beta' }, { name: 'Logo' }, { name: 'Tile' },
        ],
      },
      {
        title: 'Layout and structure',
        items: [
          { name: 'Layout grid' }, { name: 'Page', status: 'Deprecated' }, { name: 'Page header', status: 'Caution' }, { name: 'Page layout', status: 'Caution' },
        ],
      },
      { title: 'Loading', items: [{ name: 'Progress bar' }, { name: 'Skeleton' }, { name: 'Spinner', status: 'Early Access' }] },
      {
        title: 'Messaging',
        items: [
          { name: 'Banner' }, { name: 'Flag' }, { name: 'Inline message' }, { name: 'Modal dialog' },
          { name: 'Spotlight' }, { name: 'Onboarding (spotlight)', status: 'Beta' }, { name: 'Section message', status: 'Deprecated' },
        ],
      },
      {
        title: 'Navigation',
        items: [
          { name: 'Atlassian navigation', status: 'Caution' }, { name: 'Breadcrumbs' }, { name: 'Link' }, { name: 'Menu' },
          { name: 'Navigation system', status: 'Beta' }, { name: 'Pagination' }, { name: 'Side navigation', status: 'Caution' }, { name: 'Tabs' },
        ],
      },
      { title: 'Overlays and layering', items: [{ name: 'Blanket' }, { name: 'Drawer' }, { name: 'Inline dialog', status: 'Caution' }, { name: 'Popup' }, { name: 'Tooltip' }] },
      {
        title: 'Primitives',
        items: [
          { name: 'Overview' }, { name: 'Box' }, { name: 'Inline' }, { name: 'Stack' }, { name: 'Flex' },
          { name: 'Grid', status: 'Beta' }, { name: 'Bleed', status: 'Beta' }, { name: 'XCSS', status: 'Caution' }, { name: 'Responsive' },
          { name: 'Text' }, { name: 'MetricText' }, { name: 'Pressable' }, { name: 'Anchor' }, { name: 'Focusable' },
        ],
      },
      { title: 'Status indicators', items: [{ name: 'Badge' }, { name: 'Empty state' }, { name: 'Lozenge' }, { name: 'Progress indicator' }, { name: 'Progress tracker' }, { name: 'Tag' }, { name: 'Tag group' }] },
      { title: 'Text and data display', items: [{ name: 'Code' }, { name: 'Dynamic table' }, { name: 'Heading' }, { name: 'Inline edit' }, { name: 'Table', status: 'Caution' }, { name: 'Table tree' }, { name: 'Visually hidden' }] },
      {
        title: 'Libraries and tooling',
        items: [
          { name: 'CSS' }, { name: 'CSS reset', status: 'Beta' }, { name: 'Design tokens' }, { name: 'Motion' }, { name: 'Popper' }, { name: 'Portal' },
          { name: 'Pragmatic drag and drop' }, { name: 'App provider' }, { name: 'ESLint plugin', status: 'Beta' }, { name: 'Storybook addon' }, { name: 'Stylelint plugin' }, { name: 'UI Styling Standard' },
        ],
      },
    ],
  },
  patterns: {
    key: 'patterns',
    title: 'Patterns',
    intro: 'Cross-component patterns for common problems and emerging Rovo/AI experiences.',
    sourceUrl: 'https://atlassian.design/patterns/',
    groups: [{ title: 'Patterns and libraries', items: [{ name: 'Rovo and AI' }, { name: 'Design pattern library' }] }],
  },
  tools: {
    key: 'tools',
    title: 'Tools',
    intro: 'Essential tooling around Figma libraries, style rules, and plugins.',
    sourceUrl: 'https://atlassian.design/tools/',
    groups: [{ title: 'Design and implementation tools', items: [{ name: 'Figma libraries' }, { name: 'UI Styling Standard' }, { name: 'Storybook addon' }, { name: 'ESLint plugin' }, { name: 'Stylelint plugin' }] }],
  },
  'release-phases': {
    key: 'release-phases',
    title: 'Release phases',
    intro: 'Three release phases and two deprecation phases define feature readiness and support expectations.',
    sourceUrl: 'https://atlassian.design/release-phases/',
    groups: [
      { title: 'Release phases', items: [{ name: 'Early Access' }, { name: 'Beta' }, { name: 'General Availability' }] },
      { title: 'Deprecation phases', items: [{ name: 'Intent to Deprecate (Caution)' }, { name: 'Deprecated' }] },
    ],
  },
  'contact-us': {
    key: 'contact-us',
    title: 'Contact us',
    intro: 'Get help from the design system team, report issues, and contribute to the system roadmap.',
    sourceUrl: 'https://atlassian.design/contact-us/',
    groups: [{ title: 'Support and contribution', items: [{ name: 'Get help and report bugs' }, { name: 'Contribute to foundations and components' }, { name: 'Share adoption feedback and requests' }] }],
  },
};

export const sectionCards = [
  sectionMap['get-started'],
  sectionMap['foundations'],
  sectionMap['components'],
  sectionMap['patterns'],
  sectionMap['tools'],
  sectionMap['release-phases'],
  sectionMap['contact-us'],
];

export function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

const itemPathOverrides: Record<string, string> = {
  'get-started|Design': '/get-started/design/atlassians',
  'get-started|About the design system': '/get-started/about-atlassian-design-system',
  'foundations|Tokens': '/foundations/tokens',
  'components|Design tokens': '/components/tokens/all-tokens',
};

export function getItemRoutePath(sectionKey: string, itemName: string): string {
  const key = `${sectionKey}|${itemName}`;
  return itemPathOverrides[key] ?? `/${sectionKey}/${slugify(itemName)}`;
}

export function getItems(sectionKey: string): ResolvedItem[] {
  const section = sectionMap[sectionKey];
  if (!section) return [];

  return section.groups.flatMap((group) =>
    group.items.map((item) => ({
      slug: slugify(item.name),
      name: item.name,
      status: item.status,
      groupTitle: group.title,
      sectionKey,
      sectionTitle: section.title,
    }))
  );
}

export function findItem(sectionKey: string, slug: string): ResolvedItem | undefined {
  return getItems(sectionKey).find((item) => item.slug === slug);
}

export function getDetailTabs(sectionKey: string, itemName: string): DetailTab[] {
  if (sectionKey === 'components') {
    return [
      {
        id: 'examples',
        label: 'Examples',
        bullets: [
          `Default ${itemName} state with baseline interaction behavior.`,
          `${itemName} variant and state matrix (default, hover, active, disabled, selected).`,
          `${itemName} examples in dense layouts and full-width layouts.`,
        ],
      },
      {
        id: 'code',
        label: 'Code',
        bullets: [
          `${itemName} import, setup, and API contract (props, events, slots).`,
          'Token-backed styling hooks and allowed customization points.',
          'Accessibility implementation requirements and keyboard support.',
        ],
      },
      {
        id: 'usage',
        label: 'Usage',
        bullets: [
          `When to use ${itemName} and when to prefer an alternative.`,
          'Content and labeling guidance for clarity and accessibility.',
          'Do and do-not patterns for hierarchy, spacing, and interaction density.',
        ],
      },
      {
        id: 'changelog',
        label: 'Changelog',
        bullets: [
          `${itemName} release-phase updates and migration notes.`,
          'Deprecation notices, replacement guidance, and impact summary.',
          'Related updates from What’s new and linked foundation changes.',
        ],
      },
    ];
  }

  if (sectionKey === 'foundations') {
    return [
      {
        id: 'overview',
        label: 'Overview',
        bullets: [
          `${itemName} intent, scope, and relationship to system-wide standards.`,
          `How ${itemName} influences component behavior and product consistency.`,
          `${itemName} constraints and decision criteria for designers and developers.`,
        ],
      },
      {
        id: 'tokens',
        label: 'Tokens',
        bullets: [
          `${itemName} token taxonomy (primitive, semantic, component aliases).`,
          'Preferred naming conventions, fallback strategy, and migration approach.',
          'Token usage examples in code and design tooling.',
        ],
      },
      {
        id: 'accessibility',
        label: 'Accessibility',
        bullets: [
          `${itemName} accessibility requirements and evaluation criteria.`,
          'Contrast/readability and cognitive load considerations.',
          'Assistive technology and reduced-motion implications where applicable.',
        ],
      },
      {
        id: 'changelog',
        label: 'Changelog',
        bullets: [
          `${itemName} version history and compatibility notes.`,
          'Breaking and non-breaking changes with rollout guidance.',
          'Cross-links to related updates in What’s new.',
        ],
      },
    ];
  }

  return [
    { id: 'overview', label: 'Overview', bullets: [`Overview for ${itemName}.`, 'Primary guidance and ownership.', 'Dependencies and adoption notes.'] },
    { id: 'guidelines', label: 'Guidelines', bullets: ['Implementation standards.', 'Rollout and governance expectations.', 'Quality checks before release.'] },
    { id: 'changelog', label: 'Changelog', bullets: ['Document updates and decisions.', 'Track pending follow-up actions.', 'Reference related release entries.'] },
  ];
}

export function getItemDetailContent(sectionKey: string, item: ResolvedItem): ItemDetailContent {
  const baseSummary = `${item.name} belongs to ${item.sectionTitle} → ${item.groupTitle} and should be implemented using the system standards for consistency and accessibility.`;

  const responsibilities = [
    'Apply approved tokens and avoid one-off visual overrides.',
    'Preserve keyboard and assistive technology behavior in every state.',
    'Use release phase guidance before broad adoption in product surfaces.',
  ];

  const implementation = [
    `Validate ${item.name} against documented examples and usage constraints.`,
    'Confirm status-specific behavior for default, hover, focus, active, and disabled states.',
    'Track migration impact when updating versions or replacing deprecated APIs.',
  ];

  if (sectionKey === 'foundations') {
    return {
      summary: `${item.name} defines foundational system behavior and influences multiple components and product experiences.`,
      responsibilities: [
        'Keep token definitions synchronized across design and code.',
        'Document rationale for changes to preserve historical context.',
        'Run accessibility checks whenever foundational values change.',
      ],
      implementation: [
        `Review all component dependencies affected by ${item.name} changes.`,
        'Update semantic alias tokens before touching component-level styles.',
        'Publish migration guidance with concrete before/after examples.',
      ],
    };
  }

  if (sectionKey === 'components') {
    return {
      summary: `${item.name} is a reusable UI component intended for consistent behavior and visual language across products.`,
      responsibilities: [
        'Use component APIs rather than ad-hoc DOM/CSS variants.',
        'Preserve event semantics and accessibility roles.',
        'Respect status phase (beta/caution/deprecated) before production rollout.',
      ],
      implementation: [
        `Use documented ${item.name} props and slots for customization.`,
        'Avoid forking internals; compose with surrounding layout primitives.',
        'Capture regression tests for visual states and interactions.',
      ],
    };
  }

  return {
    summary: baseSummary,
    responsibilities,
    implementation,
  };
}
