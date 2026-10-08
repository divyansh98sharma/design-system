import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { getItemRoutePath, navItems, sectionMap } from './site-content';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly navItems = navItems;
  readonly sectionMap = sectionMap;

  toSectionKey(path: string): string {
    return path.replace(/^\//, '');
  }

  toItemPath(sectionPath: string, itemName: string): string {
    return getItemRoutePath(this.toSectionKey(sectionPath), itemName);
  }
}
