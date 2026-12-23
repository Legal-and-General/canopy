import { TestBed, waitForAsync } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import {
  MockComponents,
  MockDirective,
  MockRender,
  MockedComponentFixture,
  ngMocks,
} from 'ng-mocks';

import { LgFocusDirective } from '../focus';
import { LgHeadingComponent } from '../heading';
import { keyName } from '../utils/keyboard-keys';

import { LgTabItemContentComponent } from './tab-item-content/tab-item-content.component';
import { LgTabItemHeadingComponent } from './tab-item-heading/tab-item-heading.component';
import { LgTabItemComponent } from './tab-item/tab-item.component';
import { LgTabsComponent } from './tabs.component';

describe('LgTabsComponent', () => {
  let component: LgTabsComponent;
  let fixture: MockedComponentFixture<LgTabsComponent>;
  let debugElement: DebugElement;
  let el: HTMLElement;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [
        LgTabsComponent,
        MockDirective(LgFocusDirective),
        MockComponents(
          LgTabItemComponent,
          LgTabItemHeadingComponent,
          LgTabItemContentComponent,
          LgHeadingComponent,
        ),
      ],
    }).compileComponents();
  }));

  beforeEach(() => {
    ngMocks.flushTestBed();

    fixture = MockRender(`
      <lg-tabs>
        <lg-tab-item>
          <lg-tab-item-heading>Heading 1</lg-tab-item-heading>
            <lg-tab-item-content>
              <div>Content 1</div>
            </lg-tab-item-content>
        </lg-tab-item>
      </lg-tabs>
    `);

    debugElement = fixture.debugElement;
    component = debugElement.children[0].componentInstance;
    el = debugElement.children[0].nativeElement;
    fixture.detectChanges();
  });

  describe('overflow controls', () => {
    let viewport: HTMLElement;

    const setScrollMetrics = (
      clientWidth: number,
      scrollWidth: number,
      scrollLeft = 0,
    ) => {
      Object.defineProperties(viewport, {
        clientWidth: { configurable: true, value: clientWidth },
        scrollWidth: { configurable: true, value: scrollWidth },
        scrollLeft: { configurable: true, writable: true, value: scrollLeft },
      });
    };

    beforeEach(() => {
      viewport = el.querySelector<HTMLElement>('.lg-tabs__viewport');
    });

    const createRect = (left: number, right: number): DOMRect =>
      ({ left, right }) as DOMRect;

    it('disables the left control while the strip is at the start', () => {
      setScrollMetrics(100, 240);
      viewport.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();

      expect(
        el.querySelector('[aria-label="Scroll tabs left"]').getAttribute('aria-disabled'),
      ).toBe('true');

      expect(
        el
          .querySelector('[aria-label="Scroll tabs right"]')
          .getAttribute('aria-disabled'),
      ).toBe('false');
    });

    it('keeps the right control mounted but disabled at the end of the strip', () => {
      setScrollMetrics(100, 240, 139);
      viewport.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();

      expect(
        el.querySelector('[aria-label="Scroll tabs left"]').getAttribute('aria-disabled'),
      ).toBe('false');

      expect(
        el
          .querySelector('[aria-label="Scroll tabs right"]')
          .getAttribute('aria-disabled'),
      ).toBe('true');
    });

    it('does not render the controls when the strip does not overflow', () => {
      setScrollMetrics(100, 100);
      viewport.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();

      expect(el.querySelector('[aria-label="Scroll tabs left"]')).toBeNull();
      expect(el.querySelector('[aria-label="Scroll tabs right"]')).toBeNull();
    });

    it('ignores activation of a disabled control', () => {
      setScrollMetrics(100, 240);
      viewport.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();

      el.querySelector<HTMLButtonElement>('[aria-label="Scroll tabs left"]').click();
      fixture.detectChanges();

      expect(viewport.scrollLeft).toBe(0);
      expect(el.querySelector('[aria-label="Scroll tabs left"]')).not.toBeNull();
    });

    it('keeps partially visible tabs visible during overflow', () => {
      setScrollMetrics(100, 240);
      const tabButton = el.querySelector<HTMLElement>('.lg-tabs__list-item-toggle');

      component.updateScrollControls();
      fixture.detectChanges();

      expect(el.querySelector('[aria-label="Scroll tabs right"]')).not.toBeNull();

      expect(
        tabButton.classList.contains('lg-tabs__list-item-toggle--partially-hidden'),
      ).toBe(false);
    });

    it('scrolls without changing the selected tab or emitting a tab event', () => {
      setScrollMetrics(100, 240);

      vi.spyOn(viewport, 'getBoundingClientRect').mockReturnValue(createRect(0, 100));

      const tabButton = el.querySelector<HTMLElement>('.lg-tabs__list-item-toggle');

      vi.spyOn(tabButton, 'getBoundingClientRect').mockReturnValue(createRect(80, 140));

      viewport.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();
      const tabEventSpy = vi.spyOn(component.tabEvent, 'emit');

      el.querySelector<HTMLButtonElement>('[aria-label="Scroll tabs right"]').click();
      fixture.detectChanges();

      expect(viewport.scrollLeft).toBe(40);
      expect(component.selectedIndex).toBe(0);
      expect(tabEventSpy).not.toHaveBeenCalled();
    });
  });

  describe('responsive tab navigation', () => {
    const originalWindowWidth = window.innerWidth;

    const setResponsiveTabs = (width: number) => {
      component.tabs = Array.from({ length: 7 }, () => ({
        navItemTemplate: null,
        contentTemplate: null,
      }));

      Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
      window.dispatchEvent(new Event('resize'));
      fixture.detectChanges();
    };

    afterEach(() => {
      Object.defineProperty(window, 'innerWidth', {
        configurable: true,
        value: originalWindowWidth,
      });

      window.dispatchEvent(new Event('resize'));
    });

    it('shows three tabs on mobile and selects the adjacent tab with the arrows', () => {
      setResponsiveTabs(375);

      expect(el.querySelectorAll('[role="tab"]')).toHaveLength(3);

      expect(
        el
          .querySelector('[aria-label="Select previous tab"]')
          .getAttribute('aria-disabled'),
      ).toBe('true');

      el.querySelector<HTMLButtonElement>('[aria-label="Select next tab"]').click();
      fixture.detectChanges();

      expect(component.selectedIndex).toBe(1);
      expect(el.querySelectorAll('[role="tab"]')).toHaveLength(3);
      expect(el.querySelector(`#tab-item-heading-${component.id}-1`)).not.toBeNull();

      component.navigateToTab(6);
      fixture.detectChanges();

      expect(
        el.querySelector('[aria-label="Select next tab"]').getAttribute('aria-disabled'),
      ).toBe('true');

      expect(
        el
          .querySelector('[aria-label="Select previous tab"]')
          .getAttribute('aria-disabled'),
      ).toBe('false');

      el.querySelector<HTMLButtonElement>('[aria-label="Select next tab"]').click();
      fixture.detectChanges();

      expect(component.selectedIndex).toBe(6);

      expect(el.querySelector(`#tab-item-heading-${component.id}-6`)).not.toBeNull();
    });

    it('shows five tabs on tablet and keeps the selected tab in the window', () => {
      setResponsiveTabs(768);
      component.navigateToTab(5);
      fixture.detectChanges();

      expect(el.querySelectorAll('[role="tab"]')).toHaveLength(5);
      expect(el.querySelector(`#tab-item-heading-${component.id}-5`)).not.toBeNull();
      expect(el.querySelector('[aria-selected="true"]')).not.toBeNull();
    });

    it('keeps keyboard-selected tabs inside the mobile window', () => {
      setResponsiveTabs(375);
      component.navigateToTab(2);

      component.keyboardNavigation(
        new KeyboardEvent('keyup', { key: keyName.KEY_RIGHT }),
      );

      fixture.detectChanges();

      expect(component.selectedIndex).toBe(3);
      expect(el.querySelector(`#tab-item-heading-${component.id}-3`)).not.toBeNull();
      expect(el.querySelector('[aria-selected="true"]')).not.toBeNull();
    });

    it('shows all tabs on desktop and leaves physical overflow to scroll controls', () => {
      setResponsiveTabs(375);
      setResponsiveTabs(1024);

      expect(el.querySelectorAll('[role="tab"]')).toHaveLength(7);
      expect(el.querySelector('[aria-label="Select next tab"]')).toBeNull();
    });
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have the default class', () => {
    expect(el.getAttribute('class')).toContain('lg-tabs');
  });

  it('should have the role tab', () => {
    const listDebugElement = debugElement.query(By.css('.lg-tabs__list'));

    expect(listDebugElement.nativeElement.getAttribute('role')).toContain('tab');
  });

  it('should set content tab tabindex to zero', () => {
    const secondContentTab = debugElement.query(
      By.css(`#tab-item-content-${component.id}-0`),
    );

    expect(secondContentTab.nativeElement.getAttribute('tabindex')).toEqual('0');
  });

  it('should control tabs with matching label', () => {
    const secondContentTab = debugElement.query(
      By.css(`#tab-item-heading-${component.id}-0`),
    );

    expect(secondContentTab.nativeElement.getAttribute('aria-controls')).toEqual(
      `tab-item-content-${component.id}-0`,
    );
  });

  it('should set labelled by attribute for tab content', () => {
    const secondContentTab = debugElement.query(
      By.css(`#tab-item-content-${component.id}-0`),
    );

    expect(secondContentTab.nativeElement.getAttribute('aria-labelledby')).toEqual(
      `tab-item-heading-${component.id}-0`,
    );
  });

  it('should set tabpanel role on tab content', () => {
    const secondContentTab = debugElement.query(
      By.css(`#tab-item-content-${component.id}-0`),
    );

    expect(secondContentTab.nativeElement.getAttribute('role')).toEqual('tabpanel');
  });

  it('should reset isKeyboardEvent to false on blur', () => {
    component.selectedIndex = 0;
    component.isKeyboardEvent = true;
    component.blur(0);

    expect(component.isKeyboardEvent).toEqual(false);
  });

  describe('when label is investments', () => {
    beforeEach(() => {
      ngMocks.flushTestBed();

      fixture = MockRender(`
        <lg-tabs label="investments">
          <lg-tab-item></lg-tab-item>
        </lg-tabs>
      `);

      debugElement = fixture.debugElement;
      component = debugElement.children[0].componentInstance;
      el = debugElement.children[0].nativeElement;
      fixture.detectChanges();
    });

    it('should set the aria label to investments', () => {
      const listDebugElement = debugElement.query(By.css('.lg-tabs__list'));

      expect(listDebugElement.nativeElement.getAttribute('aria-label')).toBe(
        'investments',
      );
    });
  });

  describe('when are 3 tab items', () => {
    beforeEach(() => {
      ngMocks.flushTestBed();

      fixture = MockRender(`
        <lg-tabs>
          <lg-tab-item>
            <lg-tab-item-heading>Heading 1</lg-tab-item-heading>
            <lg-tab-item-content>Content 1</lg-tab-item-content>
          </lg-tab-item>
          <lg-tab-item>
            <lg-tab-item-heading>Heading 2</lg-tab-item-heading>
            <lg-tab-item-content>Content 2</lg-tab-item-content>
          </lg-tab-item>
          <lg-tab-item>
            <lg-tab-item-heading>Heading 3</lg-tab-item-heading>
            <lg-tab-item-content>Content 3</lg-tab-item-content>
          </lg-tab-item>
        </lg-tabs>
      `);

      debugElement = fixture.debugElement;
      component = debugElement.children[0].componentInstance;
      el = debugElement.children[0].nativeElement;
      fixture.detectChanges();
    });

    it('should have 3 items in the tabs array', () => {
      expect(component.tabs.length).toEqual(3);
    });

    it('second tab content should be hidden', () => {
      const secondContentTab = debugElement.query(
        By.css(`#tab-item-content-${component.id}-1`),
      );

      expect(secondContentTab.nativeElement.getAttribute('hidden')).toBeDefined();
    });

    it('the second tab should be selected and attributes applied when clicked', () => {
      const button = debugElement.query(By.css(`#tab-item-heading-${component.id}-1`));
      const content = debugElement.query(By.css(`#tab-item-content-${component.id}-1`));

      button.triggerEventHandler('click', {});
      fixture.detectChanges();

      expect(component.selectedIndex).toEqual(1);
      expect(button.nativeElement.getAttribute('tabIndex')).not.toEqual(-1);
      expect(button.nativeElement.getAttribute('aria-selected')).toEqual('true');

      expect(button.nativeElement.getAttribute('class')).toContain(
        'lg-tabs__list-item-toggle--selected',
      );

      expect(button.nativeElement.getAttribute('keyboard-focus')).not.toEqual('true');
      expect(content.nativeElement.getAttribute('hidden')).toEqual(null);
    });

    it('the selected index should be 2 when the key press is left', () => {
      component.selectedIndex = 0;
      const keyboardEvent = new KeyboardEvent('keydown', { key: keyName.KEY_LEFT });

      component.keyboardNavigation(keyboardEvent);

      expect(component.isKeyboardEvent).toEqual(true);
      expect(component.selectedIndex).toEqual(2);
    });

    it('the selected index should be 2 when the key press is up', () => {
      component.selectedIndex = 0;
      const keyboardEvent = new KeyboardEvent('keydown', { key: keyName.KEY_UP });

      component.keyboardNavigation(keyboardEvent);

      expect(component.isKeyboardEvent).toEqual(true);
      expect(component.selectedIndex).toEqual(2);
    });

    it('the selected index should be 1 when the key press is right', () => {
      component.selectedIndex = 0;
      const keyboardEvent = new KeyboardEvent('keydown', { key: keyName.KEY_RIGHT });

      component.keyboardNavigation(keyboardEvent);

      expect(component.isKeyboardEvent).toEqual(true);
      expect(component.selectedIndex).toEqual(1);
    });

    it('the selected index should be 1 when the key press is down', () => {
      component.selectedIndex = 0;
      const keyboardEvent = new KeyboardEvent('keydown', { key: keyName.KEY_DOWN });

      component.keyboardNavigation(keyboardEvent);

      expect(component.isKeyboardEvent).toEqual(true);
      expect(component.selectedIndex).toEqual(1);
    });

    it('the selected index should change from 2 to 0 when the key press is right', () => {
      component.selectedIndex = 2;
      const keyboardEvent = new KeyboardEvent('keydown', { key: keyName.KEY_RIGHT });

      component.keyboardNavigation(keyboardEvent);

      expect(component.isKeyboardEvent).toEqual(true);
      expect(component.selectedIndex).toEqual(0);
    });
  });
});
