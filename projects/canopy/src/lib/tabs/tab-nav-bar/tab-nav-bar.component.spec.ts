import { TestBed, waitForAsync } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { MockedComponentFixture, MockRender, ngMocks } from 'ng-mocks';

import { keyName } from '../../utils/keyboard-keys';

import { LgTabNavBarComponent } from './tab-nav-bar.component';
import { LgTabNavBarLinkDirective } from './tab-nav-bar-link.directive';

describe('LgTabNavBarComponent', () => {
  let component: LgTabNavBarComponent;
  let fixture: MockedComponentFixture<LgTabNavBarComponent>;
  let debugElement: DebugElement;
  let el: HTMLElement;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [ LgTabNavBarComponent, LgTabNavBarLinkDirective ],
    }).compileComponents();
  }));

  beforeEach(() => {
    ngMocks.flushTestBed();

    fixture = MockRender(`
      <lg-tab-nav-bar label="Tabbed Navigation Label">
        <a lgTabNavBarLink href="/" [isActive]="true">Tab 1</a>
        <a lgTabNavBarLink href="/">Tab 2</a>
        <a lgTabNavBarLink href="/">Tab 3</a>
        <a lgTabNavBarLink href="/">Tab 4</a>
      </lg-tab-nav-bar>
    `);

    debugElement = fixture.debugElement;
    component = debugElement.query(By.directive(LgTabNavBarComponent)).componentInstance;
    el = debugElement.query(By.directive(LgTabNavBarComponent)).nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have the role `tablist`', () => {
    expect(el.querySelector('.lg-tab-nav-bar__list')?.getAttribute('role')).toEqual(
      'tablist',
    );
  });

  it('should have the default class', () => {
    expect(el.classList.contains('lg-tab-nav-bar')).toBeTruthy();
  });

  it('should set the aria-label attribute', () => {
    expect(el.querySelector('.lg-tab-nav-bar__list')?.getAttribute('aria-label')).toEqual(
      'Tabbed Navigation Label',
    );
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
      viewport = el.querySelector<HTMLElement>('.lg-tab-nav-bar__viewport');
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

    it('keeps partially visible links visible during overflow', () => {
      setScrollMetrics(100, 240);
      const tabLink = el.querySelector<HTMLElement>('.lg-tab-nav-bar-link');

      component.updateScrollControls();
      fixture.detectChanges();

      expect(el.querySelector('[aria-label="Scroll tabs right"]')).not.toBeNull();

      expect(tabLink.classList.contains('lg-tab-nav-bar-link--partially-hidden')).toBe(
        false,
      );
    });

    it('scrolls without changing the selected tab', () => {
      setScrollMetrics(100, 240);

      vi.spyOn(viewport, 'getBoundingClientRect').mockReturnValue(createRect(0, 100));

      const tabLink = el.querySelector<HTMLElement>('.lg-tab-nav-bar-link');

      vi.spyOn(tabLink, 'getBoundingClientRect').mockReturnValue(createRect(80, 140));

      viewport.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();
      const selectedIndex = component.selectedIndex;

      el.querySelector<HTMLButtonElement>('[aria-label="Scroll tabs right"]').click();
      fixture.detectChanges();

      expect(viewport.scrollLeft).toBe(40);
      expect(component.selectedIndex).toBe(selectedIndex);
      expect(component.tabs[0].isActive).toBe(true);
    });

    it('scrolls a partially hidden selected tab to the viewport edge', () => {
      setScrollMetrics(100, 240);
      vi.spyOn(viewport, 'getBoundingClientRect').mockReturnValue(createRect(0, 100));

      const selectedTab = el.querySelectorAll<HTMLElement>('.lg-tab-nav-bar-link')[1];

      vi.spyOn(selectedTab, 'getBoundingClientRect').mockReturnValue(createRect(80, 120));

      component.updateSelectedTab(1);

      expect(viewport.scrollLeft).toBe(20);
    });

    it('does not select a tab when a scroll control receives an arrow key', () => {
      setScrollMetrics(100, 240);
      viewport.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();
      const control = el.querySelector<HTMLButtonElement>(
        '[aria-label="Scroll tabs right"]',
      );

      control.dispatchEvent(
        new KeyboardEvent('keyup', {
          bubbles: true,
          key: keyName.KEY_RIGHT,
        }),
      );

      expect(component.selectedIndex).toBe(0);
    });
  });

  describe('tabs', () => {
    let tabs: Array<DebugElement>;

    beforeEach(() => {
      tabs = debugElement.queryAll(By.directive(LgTabNavBarLinkDirective));
    });

    it('should have correct number of tabs', () => {
      expect(tabs.length).toEqual(4);
    });

    it('selected tab should have correct attributes applied', () => {
      expect(tabs[0].nativeElement.getAttribute('tabIndex')).not.toEqual(-1);
      expect(tabs[0].nativeElement.getAttribute('aria-selected')).toEqual('true');

      expect(tabs[0].nativeElement.getAttribute('class')).toContain(
        'lg-tab-nav-bar-link--selected',
      );

      expect(tabs[0].nativeElement.getAttribute('keyboard-focus')).not.toEqual('true');
    });
  });

  describe('Selected tab change', () => {
    let tabs: Array<DebugElement>;

    beforeEach(() => {
      tabs = debugElement.queryAll(By.directive(LgTabNavBarLinkDirective));
      component.updateSelectedTab(1);
      fixture.detectChanges();
    });

    it('sets the selected index to tab index', () => {
      expect(component.selectedIndex).toEqual(1);
    });

    it('selects tab', () => {
      expect(tabs[1].nativeElement.getAttribute('class')).toContain(
        'lg-tab-nav-bar-link--selected',
      );
    });

    it('deselects other tabs', () => {
      expect(tabs[0].nativeElement.getAttribute('class')).not.toContain(
        'lg-tab-nav-bar-link--selected',
      );

      expect(tabs[2].nativeElement.getAttribute('class')).not.toContain(
        'lg-tab-nav-bar-link--selected',
      );

      expect(tabs[3].nativeElement.getAttribute('class')).not.toContain(
        'lg-tab-nav-bar-link--selected',
      );
    });
  });

  describe('keyboard navigation', () => {
    let mockKeyEvent: KeyboardEvent;

    beforeEach(() => {
      component.selectedIndex = 0;
    });

    it('should select the next tab when using right key', () => {
      mockKeyEvent = new KeyboardEvent('keyup', { key: keyName.KEY_RIGHT });
      const selectSpy = vi.spyOn(component.tabs[1], 'selectByKeyboard');

      component.onKeyUp(mockKeyEvent);

      expect(component.selectedIndex).toEqual(1);
      expect(selectSpy).toHaveBeenCalled();
    });

    it('should select the next tab when using down key', () => {
      mockKeyEvent = new KeyboardEvent('keyup', { key: keyName.KEY_DOWN });
      const selectSpy = vi.spyOn(component.tabs[1], 'selectByKeyboard');

      component.onKeyUp(mockKeyEvent);

      expect(component.selectedIndex).toEqual(1);
      expect(selectSpy).toHaveBeenCalled();
    });

    it('should select the previous tab when using left key', () => {
      mockKeyEvent = new KeyboardEvent('keyup', { key: keyName.KEY_LEFT });
      const selectSpy = vi.spyOn(component.tabs[3], 'selectByKeyboard');

      component.onKeyUp(mockKeyEvent);

      expect(component.selectedIndex).toEqual(3);
      expect(selectSpy).toHaveBeenCalled();
    });

    it('should select the previous tab when using up key', () => {
      mockKeyEvent = new KeyboardEvent('keyup', { key: keyName.KEY_UP });
      const selectSpy = vi.spyOn(component.tabs[3], 'selectByKeyboard');

      component.onKeyUp(mockKeyEvent);

      expect(component.selectedIndex).toEqual(3);
      expect(selectSpy).toHaveBeenCalled();
    });
  });
});
