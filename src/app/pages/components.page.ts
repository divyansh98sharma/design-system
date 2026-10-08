import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../../ds/button/button.component';
import { CheckboxComponent } from '../../ds/checkbox/checkbox.component';
import { InputFieldComponent } from '../../ds/input-field/input-field.component';
import { getItemRoutePath, sectionMap } from '../site-content';

@Component({
  standalone: true,
  selector: 'app-components-page',
  imports: [RouterLink, ButtonComponent, CheckboxComponent, InputFieldComponent],
  template: `
    <header class="header">
      <h1>Components</h1>
      <p>Reusable building blocks for product interfaces.</p>
    </header>

    <section class="examples">
      <article class="example-card">
        <h2>Button</h2>
        <div class="row">
          <ds-button label="Primary" variant="filled" color="user" size="md"></ds-button>
          <ds-button label="Secondary" variant="outlined" color="secondary" size="md"></ds-button>
          <ds-button label="Ghost" variant="ghost" color="user" size="md"></ds-button>
        </div>
      </article>

      <article class="example-card">
        <h2>Input field</h2>
        <ds-input-field
          label="Email"
          placeholder="you@company.com"
          [showChevron]="false"
          [showSearchIcon]="false"
          supportText="Use your work email"
        ></ds-input-field>
      </article>

      <article class="example-card">
        <h2>Checkbox</h2>
        <div class="row">
          <ds-checkbox label="Receive updates" [checked]="true"></ds-checkbox>
          <ds-checkbox label="Enable beta features"></ds-checkbox>
        </div>
      </article>
    </section>

    <section class="catalog">
      @for (group of componentGroups; track group.title) {
        <article class="group">
          <h2>{{ group.title }}</h2>
          <ul>
            @for (item of group.items; track item.name) {
              <li>
                <a [routerLink]="toItemPath(item.name)">{{ item.name }}</a>
                @if (item.status) {
                  <span class="status">{{ item.status }}</span>
                }
              </li>
            }
          </ul>
        </article>
      }
    </section>
  `,
  styles: `
    .header h1 {
      color: #dfe1e6;
      font-size: clamp(2.25rem, 4.6vw, 3.1rem);
      margin: 0;
    }

    .header p {
      color: #b3bac5;
      font-size: 1.05rem;
      line-height: 1.6;
      margin: 0.6rem 0 1rem;
    }

    .examples {
      display: grid;
      gap: 0.8rem;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      margin-bottom: 1rem;
    }

    .example-card,
    .group {
      background: #1b2029;
      border: 1px solid #313744;
      border-radius: 0.65rem;
      padding: 0.8rem;
    }

    .example-card h2,
    .group h2 {
      color: #dfe1e6;
      font-size: 1rem;
      margin: 0 0 0.6rem;
    }

    .row {
      align-items: center;
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
    }

    .catalog {
      display: grid;
      gap: 0.8rem;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    }

    .group ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .group li {
      align-items: center;
      border-top: 1px solid #2b3140;
      display: flex;
      justify-content: space-between;
      gap: 0.45rem;
      padding: 0.45rem 0;
    }

    .group li:first-child { border-top: 0; }

    .group a {
      color: #9fc1ff;
      font-size: 0.86rem;
      font-weight: 600;
      text-decoration: none;
    }

    .status {
      background: #2f2a3d;
      border: 1px solid #5f5480;
      border-radius: 999px;
      color: #c7b8ff;
      font-size: 0.62rem;
      font-weight: 700;
      padding: 0.05rem 0.32rem;
      text-transform: uppercase;
    }
  `,
})
export class ComponentsPage {
  readonly componentGroups = sectionMap['components'].groups;

  toItemPath(itemName: string): string {
    return getItemRoutePath('components', itemName);
  }
}
