import { TestBed } from '@angular/core/testing';

import { LgIconRegistry } from '../../icon';

import { DocsWelcomeBottomLinksSectionComponent } from './bottom-links-section.component';
import { DocsWelcomeHeroComponent } from './hero.component';

describe('welcome documentation links', () => {
  it('opens the hero internal links in the Storybook manager', async () => {
    await TestBed.configureTestingModule({
      imports: [ DocsWelcomeHeroComponent ],
      providers: [
        {
          provide: LgIconRegistry,
          useValue: { get: vi.fn().mockResolvedValue('<svg></svg>') },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(DocsWelcomeHeroComponent);

    fixture.autoDetectChanges();
    await fixture.whenStable();

    const firstTimeCard: HTMLElement = fixture.nativeElement.querySelector(
      '.welcome-promo-card--first-time',
    );

    const links = firstTimeCard.querySelectorAll<HTMLAnchorElement>('a');

    expect(links[0].getAttribute('href')).toBe(
      './?path=/docs/development-using-canopy-installation-and-usage--docs',
    );

    expect(links[0].getAttribute('target')).toBe('_top');

    expect(links[1].getAttribute('href')).toBe(
      './?path=/docs/foundations-design-tokens--docs',
    );

    expect(links[1].getAttribute('target')).toBe('_top');
  });

  it('opens internal links in the manager and external links in a new tab', async () => {
    await TestBed.configureTestingModule({
      imports: [ DocsWelcomeBottomLinksSectionComponent ],
      providers: [
        {
          provide: LgIconRegistry,
          useValue: { get: vi.fn().mockResolvedValue('<svg></svg>') },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(DocsWelcomeBottomLinksSectionComponent);

    fixture.componentRef.setInput('heading', 'Contribute');
    fixture.componentRef.setInput('text', 'Find out more');

    fixture.componentRef.setInput('links', [
      { href: './?path=/docs/example--docs', text: 'Internal', target: '_top' },
      { href: 'https://example.com', text: 'External' },
    ]);

    fixture.autoDetectChanges();
    await fixture.whenStable();

    const links: NodeListOf<HTMLAnchorElement> =
      fixture.nativeElement.querySelectorAll('a');

    expect(links).toHaveLength(2);
    expect(links[0].getAttribute('target')).toBe('_top');
    expect(links[0].textContent).not.toContain('opens in a new tab');
    expect(links[1].getAttribute('target')).toBe('_blank');
    expect(links[1].getAttribute('rel')).toBe('noopener noreferrer');
    expect(links[1].textContent).toContain('opens in a new tab');
  });
});
