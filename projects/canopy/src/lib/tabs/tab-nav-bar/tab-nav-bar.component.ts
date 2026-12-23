import {
  AfterContentChecked,
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChildren,
  ElementRef,
  forwardRef,
  HostBinding,
  HostListener,
  Input,
  OnDestroy,
  QueryList,
  ViewChild,
  ViewEncapsulation,
  inject,
} from '@angular/core';
import { merge, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { isKeyDown, isKeyLeft, isKeyRight, isKeyUp } from '../../utils/keyboard-keys';
import { LgIconComponent } from '../../icon';

import { LgTabNavBarLinkDirective } from './tab-nav-bar-link.directive';

@Component({
  selector: 'lg-tab-nav-bar',
  templateUrl: './tab-nav-bar.component.html',
  styleUrls: [ './tab-nav-bar.component.scss' ],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [ LgIconComponent ],
})
export class LgTabNavBarComponent
implements AfterContentChecked, AfterViewInit, OnDestroy {
  private cd = inject(ChangeDetectorRef);
  private resizeObserver: ResizeObserver | undefined;

  private ngUnsubscribe: Subject<void> = new Subject<void>();
  selectedIndex = 0;
  canScrollPrevious = false;
  canScrollNext = false;
  hasOverflow = false;
  tabs: Array<LgTabNavBarLinkDirective>;
  @Input() label = 'Tabs';

  @ViewChild('tabViewport') tabViewport: ElementRef<HTMLElement>;
  @ViewChild('tabList') tabList: ElementRef<HTMLElement>;

  @ContentChildren(forwardRef(() => LgTabNavBarLinkDirective), {
    descendants: true,
  })
  tabQueryList: QueryList<LgTabNavBarLinkDirective>;

  @HostBinding('class.lg-tab-nav-bar') class = true;
  get ariaLabel() {
    return this.label
      ? this.label
      : 'Tabs';
  }

  @HostListener('keyup', [ '$event' ]) onKeyUp(event: KeyboardEvent): void {
    if (
      event.target instanceof Element &&
      event.target.closest('.lg-tab-nav-bar__scroll-control')
    ) {
      return;
    }

    const isPreviousKey = isKeyLeft(event) || isKeyUp(event);
    const isNextKey = isKeyRight(event) || isKeyDown(event);

    if (!isPreviousKey && !isNextKey) {
      return;
    }

    event.preventDefault();

    const currentSelectedTabIndex = this.tabs.findIndex(tab => tab.isActive);

    if (isPreviousKey) {
      this.selectedIndex =
        currentSelectedTabIndex === 0
          ? this.tabs.length - 1
          : currentSelectedTabIndex - 1;
    }

    if (isNextKey) {
      this.selectedIndex =
        currentSelectedTabIndex === this.tabs.length - 1
          ? 0
          : currentSelectedTabIndex + 1;
    }

    this.tabs[this.selectedIndex].selectByKeyboard();
  }

  ngOnDestroy() {
    this.ngUnsubscribe.next();
    this.ngUnsubscribe.complete();
    this.resizeObserver?.disconnect();
  }

  ngAfterViewInit() {
    this.updateScrollControls();
    this.cd.detectChanges();
    this.scrollSelectedTabIntoView();

    if (typeof ResizeObserver === 'undefined') {
      return;
    }

    this.resizeObserver = new ResizeObserver(() => this.updateScrollControls());
    this.resizeObserver.observe(this.tabViewport.nativeElement);
    this.resizeObserver.observe(this.tabList.nativeElement);
  }

  ngAfterContentChecked() {
    this.setTabs();

    this.tabQueryList.changes.pipe(takeUntil(this.ngUnsubscribe)).subscribe(() => {
      this.setTabs();
      this.cd.detectChanges();
    });
  }

  setTabs() {
    this.tabs = this.tabQueryList.toArray();

    // Set the tab indexes and initial selected tab index
    this.tabs.forEach((tab, index: number) => {
      tab.index = index;
    });

    // Update tab link active states when active tab changes
    const tabOutputs = this.tabs.map(tab => tab.selectedTabIndexChange);

    merge(...tabOutputs)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe((nextSelectedIndex: number) =>
        this.updateSelectedTab(nextSelectedIndex),
      );
  }

  updateSelectedTab(index: number) {
    this.tabs.forEach((tab, i: number) => {
      tab.isActive = i === index;
    });

    this.selectedIndex = index;
    this.scrollSelectedTabIntoView();
  }

  updateScrollControls() {
    if (!this.tabViewport) {
      return;
    }

    const viewport = this.tabViewport.nativeElement;
    const maxScrollLeft = viewport.scrollWidth - viewport.clientWidth;
    const hasOverflow = maxScrollLeft > 1;
    const canScrollPrevious = hasOverflow && viewport.scrollLeft > 1;
    const canScrollNext = hasOverflow && viewport.scrollLeft < maxScrollLeft - 1;

    if (
      hasOverflow !== this.hasOverflow ||
      canScrollPrevious !== this.canScrollPrevious ||
      canScrollNext !== this.canScrollNext
    ) {
      this.hasOverflow = hasOverflow;
      this.canScrollPrevious = canScrollPrevious;
      this.canScrollNext = canScrollNext;
      this.cd.markForCheck();
    }
  }

  scrollTabs(direction: 'previous' | 'next') {
    const canScroll =
      direction === 'previous'
        ? this.canScrollPrevious
        : this.canScrollNext;

    if (!canScroll) {
      return;
    }

    const viewport = this.tabViewport.nativeElement;
    const viewportRect = viewport.getBoundingClientRect();
    const tabElements = Array.from(
      this.tabList.nativeElement.children,
    ) as Array<HTMLElement>;
    const target =
      direction === 'next'
        ? tabElements.find(
          tab => tab.getBoundingClientRect().right > viewportRect.right + 1,
        )
        : tabElements
          .reverse()
          .find(tab => tab.getBoundingClientRect().left < viewportRect.left - 1);

    if (!target) {
      return;
    }

    const targetRect = target.getBoundingClientRect();
    const scrollDelta =
      direction === 'next'
        ? targetRect.right - viewportRect.right
        : targetRect.left - viewportRect.left;

    viewport.scrollLeft += scrollDelta;
    this.updateScrollControls();
  }

  private scrollSelectedTabIntoView() {
    const viewport = this.tabViewport?.nativeElement;
    const selectedTab = this.tabList?.nativeElement.children[this.selectedIndex] as
      HTMLElement | undefined;

    if (!viewport || !selectedTab) {
      return;
    }

    const viewportRect = viewport.getBoundingClientRect();
    const tabRect = selectedTab.getBoundingClientRect();

    if (tabRect.left < viewportRect.left) {
      viewport.scrollLeft += tabRect.left - viewportRect.left;
    } else if (tabRect.right > viewportRect.right) {
      viewport.scrollLeft += tabRect.right - viewportRect.right;
    }

    this.updateScrollControls();
  }
}
