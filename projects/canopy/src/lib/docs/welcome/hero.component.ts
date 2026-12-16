import { Component } from '@angular/core';

import { LgIconComponent } from '../../icon';
import { LgCardComponent } from '../../card/card.component';
import { LgCardHeaderComponent } from '../../card/card-header/card-header.component';
import { LgCardHeroImageComponent } from '../../card/card-hero-img/card-hero-img.component';
import { LgCardTitleComponent } from '../../card/card-title/card-title.component';
import { LgColourDirective } from '../../colour';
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
      <lg-card variant="promo">
        <lg-card-hero-img>
          <lg-pictogram name="telescope" size="md" [hasFill]="false"></lg-pictogram>
        </lg-card-hero-img>
        <lg-card-header>
          <lg-card-title [headingLevel]="2">Brand modernisation</lg-card-title>
        </lg-card-header>
        <lg-card-content>
          <p>You're viewing the latest version of Canopy.</p>
          <p>
            Look for the Updated and the Pending labels to see what's changed and what's
            coming next.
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

      <lg-card variant="promo">
        <lg-card-hero-img>
          <lg-pictogram name="announcement" size="md" [hasFill]="false"></lg-pictogram>
        </lg-card-hero-img>
        <lg-card-header>
          <lg-card-title [headingLevel]="2">Stay in the loop</lg-card-title>
        </lg-card-header>
        <lg-card-content>
          <p>You're viewing the latest version of Canopy.</p>
          <p>
            Look for the Updated and the Pending labels to see what's changed and what's
            coming next.
          </p>
        </lg-card-content>
        <lg-card-footer>
          <lg-link-menu>
            <a
              href="mailto:CanopyDesignSystem@landg.com?subject=Tell us about your project (SB)"
            >
              <lg-link-menu-item [rightIcon]="null">
                <lg-icon name="email" />
                <lg-link-menu-item-text
                  >Tell us about your project</lg-link-menu-item-text
                >
              </lg-link-menu-item>
            </a>
          </lg-link-menu>
        </lg-card-footer>
      </lg-card>

      <lg-card variant="promo" lgColour="blue" lgColourTheme="bold">
        <lg-card-hero-img>
          <lg-pictogram name="feature" size="md" [hasFill]="false"></lg-pictogram>
        </lg-card-hero-img>
        <lg-card-header>
          <lg-card-title [headingLevel]="2">First time using Canopy?</lg-card-title>
        </lg-card-header>
        <lg-card-content>
          <p>You're viewing the latest version of Canopy.</p>
          <p>
            Look for the Updated and the Pending labels to see what's changed and what's
            coming next.
          </p>
        </lg-card-content>
        <lg-card-footer>
          <lg-link-menu>
            <a href="./?path=/docs/development-using-canopy-installation-and-usage--docs">
              <lg-link-menu-item>
                <lg-link-menu-item-text
                  >Read about how to use the Angular library</lg-link-menu-item-text
                >
              </lg-link-menu-item>
            </a>
            <a href="./?path=/docs/foundations-design-tokens--docs">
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
        grid-template-columns: 7.5rem minmax(0, 1fr);
        align-items: center;
        column-gap: var(--content-gap-column-lg);
        padding-bottom: var(--dimensions-small-7);
      }

      .welcome-heading {
        grid-column: 2;
        color: var(--hero-title-block-colour);
        margin-bottom: 0;
      }

      .welcome-logo {
        width: 7.5rem;
        height: 7.5rem;
      }

      .welcome-promo-cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
        gap: var(--space-4);
        margin-top: var(--content-gap-row-xl);
      }
    `,
  ],
})
export class DocsWelcomeHeroComponent {}
