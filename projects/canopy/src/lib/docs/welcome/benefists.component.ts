import { Component } from '@angular/core';

import { LgCardComponent } from '../../card/card.component';
import { LgCardContentComponent } from '../../card/card-content/card-content.component';
import { LgCardHeroImageComponent } from '../../card/card-hero-img/card-hero-img.component';
import { LgCardTitleComponent } from '../../card/card-title/card-title.component';

@Component({
  selector: 'lg-docs-welcome-benefits',
  imports: [
    LgCardComponent,
    LgCardContentComponent,
    LgCardHeroImageComponent,
    LgCardTitleComponent,
  ],
  template: `
    <h2 class="lg-font--expressive lg-font-size-4--700">Benefits of Canopy</h2>

    <div class="benefits-grid">
      @for (benefit of benefits; track benefit) {
        <lg-card variant="promo">
          <lg-card-hero-img [src]="benefit.src" aspectRatio="16:9"></lg-card-hero-img>
          <lg-card-content>
            <lg-card-title class="lg-font--expressive" [headingLevel]="3">
              {{ benefit.text }}
            </lg-card-title>
          </lg-card-content>
        </lg-card>
      }
    </div>
  `,
  styleUrls: [ './docs-list.scss' ],
})
export class DocsWelcomeBenefitsComponent {
  benefits = [
    {
      src: 'docs/welcome/benefits/benefits-1.png',
      text: 'Reduce time and cost of building applications',
    },
    {
      src: 'docs/welcome/benefits/benefits-2.png',
      text: 'Ready-made researched and tested design patterns',
    },
    {
      src: 'docs/welcome/benefits/benefits-3.png',
      text: 'Consistent customer experience',
    },
    {
      src: 'docs/welcome/benefits/benefits-4.png',
      text: 'Confident alignment to L&G\'s brand principles',
    },
    {
      src: 'docs/welcome/benefits/benefits-5.png',
      text: 'Accessible to a minimum of AA compliance',
    },
  ];
}
