import {
  AfterContentInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ContentChildren,
  EventEmitter,
  forwardRef,
  HostListener,
  Input,
  OnDestroy,
  OnInit,
  Output,
  QueryList,
  inject,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { map } from 'rxjs/operators';
import { CdkTrapFocus } from '@angular/cdk/a11y';
import { DOCUMENT } from '@angular/common';

import { keyName } from '../utils/keyboard-keys';
import { LgCardContentComponent } from '../card';
import { LgFocusDirective } from '../focus';
import { LgPaddingDirective } from '../spacing';
import { LgCardComponent } from '../card';
import { LgButtonComponent } from '../button';

import { LgModalBodyComponent } from './modal-body/modal-body.component';
import { LgModalHeaderComponent } from './modal-header/modal-header.component';
import { LgModalService } from './modal.service';

@Component({
  selector: 'lg-modal',
  templateUrl: './modal.component.html',
  styleUrls: [ './modal.component.scss' ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'lg-modal',
  },
  imports: [
    LgCardComponent,
    CdkTrapFocus,
    LgPaddingDirective,
    LgFocusDirective,
    LgCardContentComponent,
  ],
})
export class LgModalComponent implements OnInit, AfterContentInit, OnDestroy {
  private document = inject<Document>(DOCUMENT);
  private cdr = inject(ChangeDetectorRef);
  private modalService = inject(LgModalService);

  private subscription: Subscription;
  isOpen: boolean;
  @Input() id: string;
  @Input() closeOnOverlayClick = true;
  @Output() open: EventEmitter<void> = new EventEmitter();
  @Output() closed: EventEmitter<void> = new EventEmitter();
  @Output() closedOverlayClick: EventEmitter<void> = new EventEmitter();
  @Output() closedEscKey: EventEmitter<void> = new EventEmitter();

  @ContentChild(forwardRef(() => LgModalHeaderComponent))
  modalHeaderComponent: LgModalHeaderComponent;
  @ContentChild(forwardRef(() => LgModalBodyComponent))
  modalBodyComponent: LgModalBodyComponent;
  @ContentChildren(LgButtonComponent, { descendants: true })
  modalButtons: QueryList<LgButtonComponent>;

  @HostListener('keydown', [ '$event' ]) onKeydown(event: KeyboardEvent): void {
    if (event.key === keyName.KEY_ESCAPE && this.isOpen) {
      this.modalService.close(this.id);
      this.closedEscKey.emit();
    }
  }

  // onOverlayClick and onModalClick add the following functionality:
  // clicking outside the modal closes the modal unless specified otherwise;
  // using closeOnOverlayClick will disable the behaviour. We specifically listen
  // to the `mousedown` event because with the `click` event a user could click
  // inside the modal and drag the mouse on the overlay causing the modal to close.
  @HostListener('mousedown') onOverlayClick(): void {
    if (this.closeOnOverlayClick) {
      this.modalService.close(this.id);

      this.closedOverlayClick.emit();
    }
  }

  ngOnInit(): void {
    this.subscription = this.modalService
      .isOpen$(this.id)
      .pipe(
        map(isOpen => {
          this.isOpen = isOpen;

          const bodyEl: HTMLBodyElement = this.document.querySelector('body');

          if (isOpen) {
            bodyEl.style.overflow = 'hidden';
            this.open.emit();
          } else if (isOpen !== undefined) {
            this.closed.emit();
            bodyEl.style.overflow = '';
          }

          this.cdr.detectChanges();
        }),
      )
      .subscribe();
  }

  ngAfterContentInit(): void {
    if (!this.modalHeaderComponent) {
      throw new Error('lg-modal requires an lg-modal-header.');
    }

    if (!this.modalBodyComponent) {
      throw new Error('lg-modal requires an lg-modal-body.');
    }

    if (!this.modalButtons.some(button => button.priority === 'primary')) {
      throw new Error('lg-modal requires at least one primary button.');
    }

    this.modalHeaderComponent.id = `lg-modal-header-${this.id}`;
    this.modalHeaderComponent.modalId = this.id;
    this.modalBodyComponent.id = `lg-modal-body-${this.id}`;
  }

  onModalClick(event: Event): void {
    event.stopPropagation();
  }

  ngOnDestroy(): void {
    this.modalService.remove(this.id);
    this.subscription.unsubscribe();
  }
}
