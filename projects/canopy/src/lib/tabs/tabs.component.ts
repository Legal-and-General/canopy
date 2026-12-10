import {
  AfterContentInit,
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChildren,
  ElementRef,
  EventEmitter,
  forwardRef,
  HostBinding,
  Input,
  OnDestroy,
  Output,
  QueryList,
  ViewChild,
  ViewEncapsulation,
  inject,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { NgClass, NgTemplateOutlet } from '@angular/common';

import { isKeyDown, isKeyLeft, isKeyRight, isKeyUp } from '../utils/keyboard-keys';
import { LgFocusDirective } from '../focus';
import { randomUniqueId } from '../utils';
import { LgIconComponent } from '../icon';

import { LgTabItemComponent } from './tab-item/tab-item.component';

@Component({
  selector: 'lg-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: [ './tabs.component.scss' ],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ NgClass, LgFocusDirective, LgIconComponent, NgTemplateOutlet ],
})
export class LgTabsComponent implements AfterContentInit, AfterViewInit, OnDestroy {
  private cd = inject(ChangeDetectorRef);
  private resizeObserver: ResizeObserver | undefined;

  private subscription: Subscription;
  selectedIndex = 0;
  isKeyboardEvent = false;
  canScrollPrevious = false;
  canScrollNext = false;
  hasOverflow = false;
  isDesktop = false;
  responsiveTabCount = 3;
  tabWindowStartIndex = 0;
  tabs: Array<LgTabItemComponent>;
  id = randomUniqueId();

  @ViewChild('tabViewport') tabViewport: ElementRef<HTMLElement>;
  @ViewChild('tabList') tabList: ElementRef<HTMLElement>;

  @HostBinding('class.lg-tabs') class = true;

  @ContentChildren(forwardRef(() => LgTabItemComponent), {
    descendants: true,
  })
  tabQueryList: QueryList<LgTabItemComponent>;

  @Input() label = 'tabs';

  @Output() tabEvent: EventEmitter<{ index: number }> = new EventEmitter<{
    index: number;
  }>();

  ngOnDestroy() {
    this.subscription.unsubscribe();
    this.resizeObserver?.disconnect();

    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.handleWindowResize);
    }
  }

  ngAfterContentInit() {
    this.setTabs();

    this.subscription = this.tabQueryList.changes.subscribe(() => {
      this.setTabs();
      this.cd.detectChanges();
      this.updateScrollControls();
    });
  }

  ngAfterViewInit() {
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', this.handleWindowResize);
      this.updateResponsiveWindow();
    }

    this.cd.detectChanges();
    this.updateScrollControls();
    this.cd.detectChanges();

    if (typeof ResizeObserver === 'undefined') {
      return;
    }

    this.resizeObserver = new ResizeObserver(() => this.updateScrollControls());
    this.resizeObserver.observe(this.tabViewport.nativeElement);
    this.resizeObserver.observe(this.tabList.nativeElement);
  }

  setTabs() {
    this.tabs = this.tabQueryList.toArray();
    this.selectedIndex = Math.min(this.selectedIndex, Math.max(0, this.tabs.length - 1));
    this.updateTabWindow();
  }

  get visibleTabs(): Array<{ tab: LgTabItemComponent; index: number }> {
    const tabs = this.tabs ?? [];
    const startIndex = this.isDesktop
      ? 0
      : this.tabWindowStartIndex;
    const visibleCount = this.isDesktop
      ? tabs.length
      : this.responsiveTabCount;

    return tabs.slice(startIndex, startIndex + visibleCount).map((tab, offset) => ({
      tab,
      index: startIndex + offset,
    }));
  }

  get hasResponsiveNavigation(): boolean {
    return !this.isDesktop && this.tabs?.length > this.responsiveTabCount;
  }

  get canSelectPreviousTab(): boolean {
    return this.selectedIndex > 0;
  }

  get canSelectNextTab(): boolean {
    return this.selectedIndex < (this.tabs?.length ?? 0) - 1;
  }

  updateResponsiveWindow() {
    if (typeof window === 'undefined') {
      return;
    }

    const isDesktop = window.innerWidth >= 1024;
    const responsiveTabCount = window.innerWidth >= 768
      ? 5
      : 3;

    if (isDesktop === this.isDesktop && responsiveTabCount === this.responsiveTabCount) {
      return;
    }

    this.isDesktop = isDesktop;
    this.responsiveTabCount = responsiveTabCount;
    this.updateTabWindow();
    this.updateScrollControls();
    this.cd.markForCheck();
  }

  updateScrollControls() {
    if (!this.tabViewport) {
      return;
    }

    if (!this.isDesktop) {
      this.setScrollControls(false, false, false);

      return;
    }

    const viewport = this.tabViewport.nativeElement;
    const maxScrollLeft = viewport.scrollWidth - viewport.clientWidth;
    const hasOverflow = maxScrollLeft > 1;
    const canScrollPrevious = hasOverflow && viewport.scrollLeft > 1;
    const canScrollNext = hasOverflow && viewport.scrollLeft < maxScrollLeft - 1;

    this.setScrollControls(hasOverflow, canScrollPrevious, canScrollNext);
  }

  selectAdjacentTab(direction: 'previous' | 'next') {
    const nextIndex = this.selectedIndex + (direction === 'next'
      ? 1
      : -1);

    if (nextIndex < 0 || nextIndex >= this.tabs.length) {
      return;
    }

    this.navigateToTab(nextIndex);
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

  navigateToTab(index: number) {
    this.selectedIndex = index;
    this.updateTabWindow();
    this.cd.detectChanges();

    if (this.isDesktop) {
      this.scrollSelectedTabIntoView();
    }

    this.tabEvent.emit({ index: this.selectedIndex });
  }

  keyboardNavigation(event: KeyboardEvent): void {
    this.isKeyboardEvent = true;
    const isPreviousKey = isKeyLeft(event) || isKeyUp(event);
    const isNextKey = isKeyRight(event) || isKeyDown(event);
    let newSelectedIndex = this.selectedIndex;

    if (!isPreviousKey && !isNextKey) {
      return;
    }

    event.preventDefault();

    if (isPreviousKey) {
      newSelectedIndex =
        this.selectedIndex === 0
          ? this.tabs.length - 1
          : this.selectedIndex - 1;
    }

    if (isNextKey) {
      newSelectedIndex =
        this.selectedIndex === this.tabs.length - 1
          ? 0
          : this.selectedIndex + 1;
    }

    this.navigateToTab(newSelectedIndex);
  }

  blur(index: number) {
    if (this.selectedIndex !== index) {
      return;
    }

    this.isKeyboardEvent = false;
  }

  private setScrollControls(
    hasOverflow: boolean,
    canScrollPrevious: boolean,
    canScrollNext: boolean,
  ) {
    if (
      hasOverflow === this.hasOverflow &&
      canScrollPrevious === this.canScrollPrevious &&
      canScrollNext === this.canScrollNext
    ) {
      return;
    }

    this.hasOverflow = hasOverflow;
    this.canScrollPrevious = canScrollPrevious;
    this.canScrollNext = canScrollNext;
    this.cd.markForCheck();
  }

  private updateTabWindow() {
    const tabCount = this.tabs?.length ?? 0;

    if (this.isDesktop || tabCount <= this.responsiveTabCount) {
      this.tabWindowStartIndex = 0;

      return;
    }

    const maxStartIndex = tabCount - this.responsiveTabCount;
    const centredStartIndex =
      this.selectedIndex - Math.floor(this.responsiveTabCount / 2);

    this.tabWindowStartIndex = Math.max(0, Math.min(centredStartIndex, maxStartIndex));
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

  private readonly handleWindowResize = () => this.updateResponsiveWindow();
}
