import { DebugElement } from '@angular/core';
import { TestBed, waitForAsync } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { MockComponents, MockedComponentFixture, MockRender, ngMocks } from 'ng-mocks';

import { LgHintComponent } from '../hint';
import { LgLabelComponent } from '../label';
import { LgErrorStateMatcher, LgValidationComponent } from '../validation';
import { LgButtonComponent } from '../../button';
import { LgPrefixDirective } from '../../prefix';
import { LgSuffixDirective } from '../../suffix';
import { LgIconComponent } from '../../icon';
import { LgInputFieldExternalButtonDirective } from '../input-field-external-button';

import { LgInputFieldComponent } from './input-field.component';
import { LgInputDirective } from './input.directive';

describe('LgInputFieldComponent', () => {
  let fixture: MockedComponentFixture<LgInputFieldComponent>;
  let component: LgInputFieldComponent;
  let labelInstance: LgLabelComponent;
  let inputDirectiveInstance: LgInputDirective;
  let inputFieldDebugElement: DebugElement;
  let inputWrapperDebugElement: DebugElement;
  let errorStateMatcherMock: jest.Mocked<LgErrorStateMatcher>;
  let labelDebugElement: DebugElement;

  const errorId = 'test-error-id';
  const hintId = 'test-hint-id';
  const prefixId = 'prefix-id';
  const suffixId = 'suffix-id';
  const buttonSuffixId = 'button-suffix-id';

  const suffixText = 'suffix';
  const prefixText = 'prefix';

  beforeEach(waitForAsync(() => {
    errorStateMatcherMock = {
      isControlInvalid: jest.fn().mockReturnValue(false),
    } as unknown as jest.Mocked<LgErrorStateMatcher>;

    TestBed.configureTestingModule({
      imports: [
        FormsModule,
        ReactiveFormsModule,
        LgInputFieldComponent,
        LgHintComponent,
        LgValidationComponent,
        LgInputDirective,
        LgSuffixDirective,
        LgPrefixDirective,
        LgLabelComponent,
        MockComponents(LgButtonComponent, LgIconComponent),
      ],
      providers: [
        {
          provide: LgErrorStateMatcher,
          useValue: errorStateMatcherMock,
        },
      ],
    }).compileComponents();
  }));

  function renderComponent({
    block = false,
    hasPrefix = false,
    hasSuffix = false,
    hasButtonSuffix = false,
    showLabel = true,
  }) {
    ngMocks.flushTestBed();

    fixture = MockRender(`
      <lg-input-field [block]="${block}" [showLabel]="${showLabel}">
        Label
        <lg-hint id="${hintId}">Hint</lg-hint>
        <lg-validation id="${errorId}">Error</lg-validation>
        <input lgInput />
        ${hasPrefix && `<span lgPrefix id="${prefixId}">${prefixText}</span>`}
        ${hasButtonSuffix && `<button lg-button lgSuffix id="${buttonSuffixId}">Close</button>`}
        ${hasSuffix && `<span lgSuffix id="${suffixId}">${suffixText}</span>`}
      </lg-input-field>
    `);

    component = fixture.point.componentInstance;
    fixture.detectChanges();

    inputFieldDebugElement = fixture.debugElement.query(
      By.directive(LgInputFieldComponent),
    );

    labelInstance = fixture.debugElement.query(
      By.directive(LgLabelComponent),
    ).componentInstance;

    inputDirectiveInstance = ngMocks.get(ngMocks.find('input'), LgInputDirective);

    inputWrapperDebugElement = fixture.debugElement.query(
      By.css('.lg-input-field__inputs'),
    );

    labelDebugElement = fixture.debugElement.query(By.directive(LgLabelComponent));
  }

  describe('markup', () => {
    beforeEach(() => {
      renderComponent({});
    });

    it('adds the for attribute to the label', () => {
      expect(labelInstance.for).toEqual(inputDirectiveInstance.id);
    });

    it('links the hint to the input field with the correct aria attributes', () => {
      expect(inputDirectiveInstance.ariaDescribedBy).toContain(hintId);
    });

    it('links the error to the input field with the correct aria attributes', () => {
      expect(inputDirectiveInstance.ariaDescribedBy).toContain(errorId);
    });

    it('combines both the hint and error ids to create the aria described attribute', () => {
      expect(inputDirectiveInstance.ariaDescribedBy).toBe(`${hintId} ${errorId}`);
    });
  });

  describe('showLabel', () => {
    it('doesn\'t add the visually hidden class if the showLabel property is true', () => {
      renderComponent({ showLabel: true });

      expect(labelDebugElement.nativeElement.getAttribute('class')).not.toContain(
        'lg-visually-hidden',
      );
    });

    it('adds the visually hidden class if the showLabel property is false', () => {
      renderComponent({ showLabel: false });

      expect(labelDebugElement.nativeElement.getAttribute('class')).toContain(
        'lg-visually-hidden',
      );
    });
  });

  describe('block', () => {
    beforeEach(() => {
      renderComponent({ block: true });
    });

    it('sets the input element to block if block property is set', () => {
      expect(inputDirectiveInstance.block).toBe(true);
    });

    it('adds the input element block class if block property is set', () => {
      expect(inputFieldDebugElement.nativeElement.getAttribute('class')).toContain(
        'lg-input-field--block',
      );
    });
  });

  describe('focus', () => {
    beforeEach(() => {
      renderComponent({});
    });

    it('adds a focus class when the input is focused', () => {
      inputWrapperDebugElement.triggerEventHandler('focusin', {
        target: { nodeName: 'INPUT' },
      });

      fixture.detectChanges();

      expect(inputFieldDebugElement.nativeElement.getAttribute('class')).toContain(
        'lg-input-field--focus',
      );
    });

    it('does not add a focus class if a child other than the input itself is focused', () => {
      inputWrapperDebugElement.triggerEventHandler('focusin', {
        target: { nodeName: 'BUTTON' },
      });

      fixture.detectChanges();

      expect(inputFieldDebugElement.nativeElement.getAttribute('class')).not.toContain(
        'lg-input-field--focus',
      );
    });

    it('removes a focus class when the input wrapper is focused out', () => {
      inputWrapperDebugElement.triggerEventHandler('focusin', {
        target: { nodeName: 'INPUT' },
      });

      fixture.detectChanges();

      expect(inputFieldDebugElement.nativeElement.getAttribute('class')).toContain(
        'lg-input-field--focus',
      );

      inputWrapperDebugElement.triggerEventHandler('focusout', {});
      fixture.detectChanges();

      expect(inputFieldDebugElement.nativeElement.getAttribute('class')).not.toContain(
        'lg-input-field--focus',
      );
    });
  });

  describe('hover', () => {
    beforeEach(() => {
      renderComponent({});
      inputWrapperDebugElement.triggerEventHandler('mouseenter', {});
      fixture.detectChanges();
    });

    it('adds a hover class to the input wrapper when the input is moused over', () => {
      expect(inputFieldDebugElement.nativeElement.getAttribute('class')).toContain(
        'lg-input-field--hover',
      );
    });

    it('removes a hover class from the input wrapper when the input is moused out', () => {
      expect(inputFieldDebugElement.nativeElement.getAttribute('class')).toContain(
        'lg-input-field--hover',
      );

      inputWrapperDebugElement.triggerEventHandler('mouseleave', {});
      fixture.detectChanges();

      expect(inputFieldDebugElement.nativeElement.getAttribute('class')).not.toContain(
        'lg-input-field--hover',
      );
    });
  });

  describe('error', () => {
    beforeEach(() => {
      renderComponent({});
      fixture.detectChanges();
    });

    it('adds an error class to the input wrapper when the control is invalid', () => {
      jest.spyOn(component, 'errorClass', 'get').mockReturnValue(true);
      fixture.detectChanges();

      expect(inputFieldDebugElement.nativeElement.getAttribute('class')).toContain(
        'lg-input-field--error',
      );
    });

    it('does not add the error class to the input wrapper when the control is valid', () => {
      jest.spyOn(component, 'errorClass', 'get').mockReturnValue(false);
      fixture.detectChanges();

      expect(inputFieldDebugElement.nativeElement.getAttribute('class')).not.toContain(
        'lg-input-field--error',
      );
    });
  });

  describe('suffixes', () => {
    beforeEach(() => {
      renderComponent({ hasSuffix: true });
    });

    it('renders the suffix into the suffix wrapper', () => {
      expect(inputWrapperDebugElement.nativeElement.textContent).toContain(suffixText);
    });

    it('links the hint to the input field with the correct aria attributes', () => {
      expect(inputDirectiveInstance.ariaDescribedBy).toContain(suffixId);
    });

    it('does not link suffix buttons to the input field aria describedby', () => {
      renderComponent({ hasButtonSuffix: true });

      expect(inputDirectiveInstance.ariaDescribedBy).toContain(hintId);
      expect(inputDirectiveInstance.ariaDescribedBy).toContain(errorId);
      expect(inputDirectiveInstance.ariaDescribedBy).not.toContain(buttonSuffixId);
    });
  });

  describe('prefixes', () => {
    beforeEach(() => {
      renderComponent({ hasPrefix: true });
    });

    it('renders the prefix into the prefix wrapper', () => {
      expect(inputWrapperDebugElement.nativeElement.textContent).toContain(prefixText);
    });

    it('links the hint to the input field with the correct aria attributes', () => {
      expect(inputDirectiveInstance.ariaDescribedBy).toContain(prefixId);
    });
  });
});

describe('LgInputFieldComponent disabled state', () => {
  let fixture: MockedComponentFixture;
  let control: FormControl;
  let input: HTMLInputElement;
  let field: HTMLElement;
  let buttons: Array<HTMLButtonElement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        LgInputFieldComponent,
        LgInputDirective,
        LgButtonComponent,
        LgSuffixDirective,
        LgInputFieldExternalButtonDirective,
      ],
      providers: [
        {
          provide: LgErrorStateMatcher,
          useValue: { isControlInvalid: jest.fn().mockReturnValue(false) },
        },
      ],
    }).compileComponents();
  });

  function renderInput(disabled = true): void {
    ngMocks.flushTestBed();
    control = new FormControl({ value: 'REF-123456', disabled: true });

    if (!disabled) {
      control.enable();
    }

    fixture = MockRender(
      `
        <lg-input-field>
          Reference
          <input lgInput [formControl]="control" />
          <button type="button" lg-button lgSuffix priority="add-on">Clear</button>
          <button type="button" lg-button lgInputFieldExternalButton>Search</button>
        </lg-input-field>
      `,
      { control },
    );

    fixture.detectChanges();

    input = fixture.nativeElement.querySelector('input');
    field = fixture.nativeElement.querySelector('lg-input-field');
    buttons = Array.from(fixture.nativeElement.querySelectorAll('button'));
  }

  function expectDisabledState(disabled: boolean): void {
    expect(control.disabled).toBe(disabled);
    expect(field.classList.contains('lg-input-field--disabled')).toBe(disabled);
    expect(input.disabled).toBe(disabled);
    expect(input.value).toBe('REF-123456');
    expect(control.value).toBe('REF-123456');
    expect(buttons).toHaveLength(2);

    buttons.forEach(button => {
      expect(button.disabled).toBe(disabled);
    });
  }

  it('preserves the value and disables the input and both buttons initially', () => {
    renderInput();

    expectDisabledState(true);
  });

  it('disables the input and both buttons when the control is disabled', () => {
    renderInput(false);
    expectDisabledState(false);

    control.disable();
    fixture.detectChanges();

    expectDisabledState(true);
  });

  it('enables the input and both buttons when the control is enabled', () => {
    renderInput();

    control.enable();
    fixture.detectChanges();

    expectDisabledState(false);
  });

  it('updates buttons when the control is disabled without emitting events', () => {
    renderInput(false);
    let emittedEvents = 0;

    control.statusChanges.subscribe(() => emittedEvents++);
    control.events.subscribe(() => emittedEvents++);

    control.disable({ emitEvent: false });
    fixture.detectChanges();

    expectDisabledState(true);
    expect(emittedEvents).toBe(0);
  });

  it('updates buttons when the control is enabled without emitting events', () => {
    renderInput();
    let emittedEvents = 0;

    control.statusChanges.subscribe(() => emittedEvents++);
    control.events.subscribe(() => emittedEvents++);

    control.enable({ emitEvent: false });
    fixture.detectChanges();

    expectDisabledState(false);
    expect(emittedEvents).toBe(0);
  });

  it('disables buttons projected after the control is disabled', () => {
    ngMocks.flushTestBed();
    let activations = 0;
    const params = {
      control: new FormControl('REF-123456', { nonNullable: true }),
      showButtons: false,
      activate: () => activations++,
    };
    const dynamicFixture = MockRender(
      `
        <lg-input-field>
          Reference
          <input lgInput [formControl]="control" />
          @if (showButtons) {
            <button type="button" lg-button lgSuffix (click)="activate()">Clear</button>
            <button
              type="button"
              lg-button
              lgInputFieldExternalButton
              (click)="activate()"
            >
              Search
            </button>
          }
        </lg-input-field>
      `,
      params,
    );
    const dynamicElement: HTMLElement = dynamicFixture.nativeElement;

    params.control.disable({ emitEvent: false });
    dynamicFixture.detectChanges();

    expect(
      dynamicElement.querySelector('lg-input-field')
        .classList.contains('lg-input-field--disabled'),
    ).toBe(true);

    dynamicFixture.componentInstance.showButtons = true;
    dynamicFixture.detectChanges();

    const projectedButtons = Array.from(
      dynamicElement.querySelectorAll<HTMLButtonElement>('button'),
    );

    expect(projectedButtons).toHaveLength(2);

    projectedButtons.forEach(button => {
      expect(button.disabled).toBe(true);
    });

    projectedButtons[0].focus();
    projectedButtons[0].click();
    expect(document.activeElement).not.toBe(projectedButtons[0]);
    expect(activations).toBe(0);
  });
});
