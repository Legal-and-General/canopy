import { Component } from '@angular/core';

import { LgCardComponent } from '../../card/card.component';
import { LgCardContentComponent } from '../../card/card-content/card-content.component';
import { LgCardHeaderComponent } from '../../card/card-header/card-header.component';
import { LgCardHeroImageComponent } from '../../card/card-hero-img/card-hero-img.component';
import { LgCardTitleComponent } from '../../card/card-title/card-title.component';
import { LgPictogramComponent } from '../../pictogram';

@Component({
  selector: 'lg-docs-welcome-inside',
  imports: [
    LgCardComponent,
    LgCardContentComponent,
    LgCardHeaderComponent,
    LgCardHeroImageComponent,
    LgCardTitleComponent,
    LgPictogramComponent,
  ],
  template: `
    <h2 class="lg-font--expressive lg-font-size-4--700">What's inside</h2>

    <div class="docs-list">
      @for (section of sections; track section) {
        <lg-card variant="promo">
          <lg-card-hero-img>
            <lg-pictogram
              [name]="section.pictogram"
              size="md"
              [hasFill]="false"
            ></lg-pictogram>
          </lg-card-hero-img>
          <lg-card-header>
            <lg-card-title [headingLevel]="3">{{ section.heading }}</lg-card-title>
          </lg-card-header>
          <lg-card-content>
            <p>{{ section.text }}</p>
          </lg-card-content>
        </lg-card>
      }
    </div>
  `,
  styleUrls: [ './docs-list.scss' ],
})
export class DocsWelcomeInsideComponent {
  sections = [
    {
      pictogram: 'connections',
      heading: 'Principles',
      text: 'Design and development standards upon which Canopy has been built.',
    },
    {
      pictogram: 'globe',
      heading: 'Foundations',
      text: 'Basic primitive elements such as colours, typography, icons and design tokens.',
    },
    {
      pictogram: 'jigsaw',
      heading: 'Components',
      text: 'Building blocks such as buttons, inputs and tables.',
    },
    {
      pictogram: 'website',
      heading: 'Patterns',
      text: 'Researched and tested design patterns that help users in specific scenarios.',
    },
    {
      pictogram: 'website',
      heading: 'Templates',
      text: 'Page layouts for specific scenarios such as product pages and form journeys.',
    },
    {
      pictogram: 'tape-measure',
      heading: 'Helpers',
      text: 'A set of Angular directives and pipes, SCSS mixins, CSS classes and variables which allow for quicker and standardised development.',
    },
  ] as const;
}
