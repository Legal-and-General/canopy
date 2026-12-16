import { Component } from '@angular/core';

import { LgIconComponent } from '../../icon';
import { LgCardComponent } from '../../card/card.component';
import { LgCardHeaderComponent } from '../../card/card-header/card-header.component';
import { LgCardHeroImageComponent } from '../../card/card-hero-img/card-hero-img.component';
import { LgCardTitleComponent } from '../../card/card-title/card-title.component';
import { LgColourDirective } from '../../colour';
import { LgOrientationDirective } from '../../orientation';
import { LgPictogramComponent } from '../../pictogram';
import { LgCardContentComponent, LgCardFooterComponent } from '../../card';
import {
  LgLinkMenuComponent,
  LgLinkMenuItemComponent,
  LgLinkMenuItemTextComponent,
} from '../../link-menu';

@Component({
  selector: 'lg-docs-welcome-hero',
  imports: [
    LgIconComponent,
    LgCardComponent,
    LgCardHeaderComponent,
    LgCardHeroImageComponent,
    LgCardTitleComponent,
    LgCardContentComponent,
    LgCardFooterComponent,
    LgLinkMenuComponent,
    LgLinkMenuItemComponent,
    LgLinkMenuItemTextComponent,
    LgColourDirective,
    LgOrientationDirective,
    LgPictogramComponent,
  ],
  template: `
    <div class="welcome-intro">
      <div class="welcome-logo-container">
        <img class="welcome-logo" src="docs/welcome/logo.png" alt="Canopy logo" />
      </div>
      <h1 class="lg-font--expressive lg-font-size-6--500 welcome-heading">
        Welcome to Canopy,<br />L&G's digital design system.
      </h1>
    </div>

    <div class="welcome-promo-cards">
      <lg-card class="welcome-promo-card--brand" variant="promo">
        <lg-card-hero-img>
          <lg-pictogram name="telescope" size="md" [hasFill]="false"></lg-pictogram>
        </lg-card-hero-img>
        <lg-card-header>
          <lg-card-title [headingLevel]="2">Brand modernisation</lg-card-title>
        </lg-card-header>
        <lg-card-content>
          <p>You're viewing the latest version of Canopy.</p>
          <p>
            Look for the <strong>Updated</strong> and the <strong>Pending</strong> labels
            to see what's changed and what's coming next.
          </p>
        </lg-card-content>
        <lg-card-footer>
          <lg-link-menu>
            <a
              href="https://github.com/Legal-and-General/canopy/releases"
              target="_blank"
            >
              <lg-link-menu-item>
                <lg-link-menu-item-text>View latest releases</lg-link-menu-item-text>
              </lg-link-menu-item>
            </a>
            <a
              href="https://legal-and-general.github.io/canopy/lg-sb-legacy"
              target="_blank"
            >
              <lg-link-menu-item>
                <lg-link-menu-item-text>View legacy Canopy</lg-link-menu-item-text>
              </lg-link-menu-item>
            </a>
          </lg-link-menu>
        </lg-card-footer>
      </lg-card>

      <lg-card
        class="welcome-promo-card--stay-in-loop"
        variant="promo"
        [lgOrientation]="{ sm: 'vertical', lg: 'horizontal' }"
      >
        <lg-card-hero-img>
          <lg-pictogram name="announcement" size="md" [hasFill]="false"></lg-pictogram>
        </lg-card-hero-img>
        <lg-card-header>
          <lg-card-title [headingLevel]="2">Stay in the loop</lg-card-title>
        </lg-card-header>
        <lg-card-content>
          <p>
            Let us know where you're using Canopy. We can keep you updated on changes and
            help you move to the latest version.
          </p>
        </lg-card-content>
        <lg-card-footer>
          <a
            href="mailto:CanopyDesignSystem@landg.com?subject=Tell us about your project (SB)"
          >
            <lg-icon name="email" /> Tell us about your project
          </a>
        </lg-card-footer>
      </lg-card>

      <lg-card
        class="welcome-promo-card--first-time"
        variant="promo"
        lgColour="blue"
        lgColourTheme="bold"
      >
        <lg-card-hero-img>
          <lg-pictogram name="feature" size="md" [hasFill]="false"></lg-pictogram>
        </lg-card-hero-img>
        <lg-card-header>
          <lg-card-title [headingLevel]="2">First time using Canopy?</lg-card-title>
        </lg-card-header>
        <lg-card-content>
          <p>
            Successful Canopy projects start with the right setup - If it's your first
            time using Canopy in a project, we strongly recommend reading our usage guide
            before you begin.
          </p>
        </lg-card-content>
        <lg-card-footer>
          <lg-link-menu>
            <a
              href="./?path=/docs/development-using-canopy-installation-and-usage--docs"
              target="_top"
            >
              <lg-link-menu-item>
                <lg-link-menu-item-text
                  >Read about how to use the Angular library</lg-link-menu-item-text
                >
              </lg-link-menu-item>
            </a>
            <a href="./?path=/docs/foundations-design-tokens--docs" target="_top">
              <lg-link-menu-item>
                <lg-link-menu-item-text>Learn about design tokens</lg-link-menu-item-text>
              </lg-link-menu-item>
            </a>
            <a
              href="mailto:CanopyDesignSystem@landg.com?subject=Request%20to%20use%20Canopy%20Figma%20library&body=My%20name%0D%0A%0D%0AMy%20email%20address%0D%0A%0D%0ATell%20us%20a%20bit%20more%20about%20the%20project%20you%20intend%20to%20use%20it%20on%20(optional)"
            >
              <lg-link-menu-item>
                <lg-link-menu-item-text
                  >Request access to the Figma design libraries</lg-link-menu-item-text
                >
              </lg-link-menu-item>
            </a>
          </lg-link-menu>
        </lg-card-footer>
      </lg-card>
    </div>
  `,
  styles: [
    `
      .welcome-intro {
        position: relative;
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        align-items: center;
        row-gap: var(--content-gap-column-lg);
        column-gap: var(--content-gap-column-lg);
        padding-bottom: var(--dimensions-small-7);
      }

      .welcome-heading {
        grid-column: 1;
        color: var(--hero-title-block-colour);
        margin-bottom: 0;
      }

      .welcome-logo {
        width: 7.5rem;
        height: 7.5rem;
      }

      .welcome-promo-cards {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        grid-template-areas:
          'brand'
          'first-time'
          'stay-in-loop';
        gap: var(--content-gap-row-xl);
        margin-top: var(--content-gap-row-xl);

        > lg-card {
          margin-bottom: 0;
        }
      }

      .welcome-promo-card--brand {
        grid-area: brand;
      }

      .welcome-promo-card--first-time {
        grid-area: first-time;

        lg-card-footer {
          padding-top: var(--card-padding-y);
        }
      }

      .welcome-promo-card--stay-in-loop {
        grid-area: stay-in-loop;
      }

      @media (min-width: 64rem) {
        .welcome-intro {
          grid-template-columns: 7.5rem minmax(0, 1fr);
        }

        .welcome-heading {
          grid-column: 2;
        }

        .welcome-promo-cards {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          grid-template-areas:
            'brand first-time'
            'stay-in-loop stay-in-loop';
        }
      }
    `,
  ],
})
export class DocsWelcomeHeroComponent {}
