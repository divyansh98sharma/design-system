import { Routes } from '@angular/router';
import { ComponentsPage } from './pages/components.page';
import { FoundationsTokensPage } from './pages/foundations-tokens.page';
import { FoundationsOverviewPage } from './pages/foundations-overview.page';
import { GetStartedDetailPage } from './pages/get-started-detail.page';
import { HomePage } from './pages/home.page';
import { ItemDetailPage } from './pages/item-detail.page';
import { SectionPage } from './pages/section.page';
import { TokensPage } from './pages/tokens.page';
import { UpdateDetailPage } from './pages/update-detail.page';
import { WhatsNewPage } from './pages/whats-new.page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'whats-new', component: WhatsNewPage },
  { path: 'whats-new/:slug', component: UpdateDetailPage },

  { path: 'get-started', component: SectionPage, data: { key: 'get-started' } },
  { path: 'get-started/design/atlassians', component: GetStartedDetailPage, data: { pageKey: 'atlassians' } },
  { path: 'get-started/about-atlassian-design-system', component: GetStartedDetailPage, data: { pageKey: 'about-atlassian-design-system' } },
  { path: 'get-started/:item', component: ItemDetailPage, data: { sectionKey: 'get-started' } },

  { path: 'foundations', component: FoundationsOverviewPage },
  { path: 'foundations/tokens', component: FoundationsTokensPage },
  { path: 'foundations/:item', component: ItemDetailPage, data: { sectionKey: 'foundations' } },

  { path: 'components', component: ComponentsPage },
  { path: 'components/tokens', redirectTo: 'components/tokens/all-tokens', pathMatch: 'full' },
  { path: 'components/tokens/:tab', component: TokensPage },
  { path: 'components/:item', component: ItemDetailPage, data: { sectionKey: 'components' } },

  { path: 'patterns', component: SectionPage, data: { key: 'patterns' } },
  { path: 'patterns/:item', component: ItemDetailPage, data: { sectionKey: 'patterns' } },

  { path: 'tools', component: SectionPage, data: { key: 'tools' } },
  { path: 'tools/:item', component: ItemDetailPage, data: { sectionKey: 'tools' } },

  { path: 'release-phases', component: SectionPage, data: { key: 'release-phases' } },
  { path: 'release-phases/:item', component: ItemDetailPage, data: { sectionKey: 'release-phases' } },

  { path: 'contact-us', component: SectionPage, data: { key: 'contact-us' } },
  { path: 'contact-us/:item', component: ItemDetailPage, data: { sectionKey: 'contact-us' } },

  { path: '**', redirectTo: '' },
];
