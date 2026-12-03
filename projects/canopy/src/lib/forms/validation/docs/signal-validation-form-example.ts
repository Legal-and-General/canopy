import { Component, signal } from '@angular/core';
import {
  FormField,
  apply,
  form,
  minLength,
  required,
  submit,
  validate,
} from '@angular/forms/signals';

import { LgButtonComponent } from '../../../button';
import { LgHintComponent } from '../../hint';
import {
  LgSignalCheckboxComponent,
  LgSignalCheckboxGroupComponent,
  LgSignalCheckboxOptionComponent,
  lgRequiredCheckboxGroup,
} from '../../signal-checkbox';
import { LgSignalDateFieldComponent, lgPastDateSchema } from '../../signal-date';
import { LgSignalInputDirective, LgSignalInputFieldComponent } from '../../signal-input';
import {
  LgSignalRadioButtonComponent,
  LgSignalRadioGroupComponent,
} from '../../signal-radio';
import {
  LgSignalSelectDirective,
  LgSignalSelectFieldComponent,
} from '../../signal-select';
import { LgSignalSortCodeDirective, lgSortCodeSchema } from '../../signal-sort-code';
import { LgValidationComponent } from '../validation.component';

interface ExampleState {
  invalid: () => boolean;
  dirty: () => boolean;
  touched: () => boolean;
  errors: () => ReadonlyArray<ExampleError>;
  focusBoundControl: () => void;
}

interface ExampleError {
  kind: string;
  field?: string;
  fields?: Array<string>;
}

@Component({
  selector: 'lg-signal-validation-form',
  imports: [
    FormField,
    LgButtonComponent,
    LgHintComponent,
    LgSignalCheckboxComponent,
    LgSignalCheckboxGroupComponent,
    LgSignalCheckboxOptionComponent,
    LgSignalDateFieldComponent,
    LgSignalInputDirective,
    LgSignalInputFieldComponent,
    LgSignalRadioButtonComponent,
    LgSignalRadioGroupComponent,
    LgSignalSelectDirective,
    LgSignalSelectFieldComponent,
    LgSignalSortCodeDirective,
    LgValidationComponent,
  ],
  template: `
    <form novalidate (submit)="onSubmit($event)">
      <h2>Validation test form</h2>
      <p>
        This is a test form to ensure validation works and that the fields have the
        correct aria controls.
      </p>
      <p>
        All fields are required. selecting or typing the word 'invalid' into a field will
        trigger inline validation. All validation rules are also ran on submission of the
        form.
      </p>
      <lg-signal-input-field id="validation-text" [submitted]="submitted()">
        Text
        <lg-hint>This is a standard input field</lg-hint>
        @if (showError(fields.text())) {
          @if (hasError(fields.text(), 'required')) {
            <lg-validation>Text is a required field</lg-validation>
          }
          @if (hasError(fields.text(), 'minLength')) {
            <lg-validation>Text should be at least 4 characters</lg-validation>
          }
          @if (hasError(fields.text(), 'invalid')) {
            <lg-validation>Please enter a valid value</lg-validation>
          }
        }
        <input lgSignalInput [formField]="fields.text" />
      </lg-signal-input-field>
      <lg-signal-input-field id="validation-textarea" [submitted]="submitted()">
        Text area
        <lg-hint>This is a standard text area field</lg-hint>
        @if (showError(fields.textArea())) {
          @if (hasError(fields.textArea(), 'required')) {
            <lg-validation>Text area is a required field</lg-validation>
          }
          @if (hasError(fields.textArea(), 'minLength')) {
            <lg-validation>Text area should be at least 4 characters</lg-validation>
          }
          @if (hasError(fields.textArea(), 'invalid')) {
            <lg-validation>Please enter a valid value</lg-validation>
          }
        }
        <textarea lgSignalInput [formField]="fields.textArea" rows="4"></textarea>
      </lg-signal-input-field>
      <lg-signal-select-field id="validation-select" [submitted]="submitted()">
        Select field
        <lg-hint>This is a standard single option select field</lg-hint>
        @if (showError(fields.select())) {
          @if (hasError(fields.select(), 'invalid')) {
            <lg-validation>Please select a valid option</lg-validation>
          }
          @if (hasError(fields.select(), 'required')) {
            <lg-validation>Select is a required field</lg-validation>
          }
        }
        <select lgSignalSelect [formField]="fields.select">
          <option value="">Select an option</option>
          <option value="blue">Blue</option>
          <option value="red">Red</option>
          <option value="green">Green</option>
          <option value="yellow">Yellow</option>
          <option value="invalid">Invalid</option>
        </select>
      </lg-signal-select-field>
      <lg-signal-radio-group [formField]="fields.radio" [submitted]="submitted()">
        Radio option <lg-hint>This is a standard radio group</lg-hint>
        @if (showError(fields.radio())) {
          @if (hasError(fields.radio(), 'invalid')) {
            <lg-validation>Please select a valid option</lg-validation>
          }
          @if (hasError(fields.radio(), 'required')) {
            <lg-validation>Please select an option</lg-validation>
          }
        }
        <lg-signal-radio-button id="validation-radio" value="yellow"
          >Yellow</lg-signal-radio-button
        >
        <lg-signal-radio-button value="red">Red</lg-signal-radio-button>
        <lg-signal-radio-button value="blue">Blue</lg-signal-radio-button>
        <lg-signal-radio-button value="invalid">Invalid</lg-signal-radio-button>
      </lg-signal-radio-group>
      <lg-signal-segment-group [formField]="fields.segment" [submitted]="submitted()">
        Segment option <lg-hint>This is a standard segment group</lg-hint>
        @if (showError(fields.segment())) {
          @if (hasError(fields.segment(), 'invalid')) {
            <lg-validation>Please select a valid option</lg-validation>
          }
          @if (hasError(fields.segment(), 'required')) {
            <lg-validation>Please select an option</lg-validation>
          }
        }
        <lg-signal-segment-button id="validation-segment" value="yellow"
          >Yellow</lg-signal-segment-button
        >
        <lg-signal-segment-button value="red">Red</lg-signal-segment-button>
        <lg-signal-segment-button value="blue">Blue</lg-signal-segment-button>
        <lg-signal-segment-button value="invalid">Invalid</lg-signal-segment-button>
      </lg-signal-segment-group>
      <lg-signal-checkbox-group [formField]="fields.colours" [submitted]="submitted()">
        Checkbox group <lg-hint>This is a standard checkbox group</lg-hint>
        @if (showError(fields.colours())) {
          @if (hasError(fields.colours(), 'required')) {
            <lg-validation>Please select an option</lg-validation>
          }
        }
        <lg-signal-toggle id="validation-colours" value="red">Red</lg-signal-toggle>
        <lg-signal-toggle value="yellow">Yellow</lg-signal-toggle>
        <lg-signal-toggle value="green">Green</lg-signal-toggle>
        <lg-signal-toggle value="blue">Blue</lg-signal-toggle>
      </lg-signal-checkbox-group>
      <lg-signal-checkbox
        id="validation-checkbox"
        [formField]="fields.checkbox"
        [submitted]="submitted()"
      >
        Checkbox
        @if (showError(fields.checkbox())) {
          @if (hasError(fields.checkbox(), 'required')) {
            <lg-validation>You must check the checkbox</lg-validation>
          }
        }
      </lg-signal-checkbox>
      <lg-signal-date-field
        dateId="validation-date"
        [formField]="fields.date"
        [submitted]="submitted()"
      >
        Date of birth
        @if (showError(fields.date())) {
          <lg-validation>
            @if (hasError(fields.date(), 'invalidField')) {
              Enter a valid {{ errorField(fields.date()) }}
            }
            @if (hasError(fields.date(), 'invalidFields')) {
              Enter a valid {{ errorFields(fields.date())[0] }} and
              {{ errorFields(fields.date())[1] }}
            }
            @if (hasError(fields.date(), 'requiredField')) {
              Date of birth must include a {{ errorField(fields.date()) }}
            }
            @if (hasError(fields.date(), 'requiredFields')) {
              Date of birth must include a {{ errorFields(fields.date())[0] }} and
              {{ errorFields(fields.date())[1] }}
            }
            @if (hasError(fields.date(), 'invalidDate')) {
              Enter a valid date of birth
            }
            @if (hasError(fields.date(), 'pastDate')) {
              Date must be in the past
            }
            @if (hasError(fields.date(), 'required')) {
              Enter a date of birth
            }
          </lg-validation>
        }
      </lg-signal-date-field>
      <lg-signal-date-field
        dateId="validation-inner-date"
        [formField]="fields.inner.date"
        [submitted]="submitted()"
      >
        Inner date field
        @if (showError(fields.inner.date())) {
          <lg-validation>
            @if (hasError(fields.inner.date(), 'invalidField')) {
              Enter a valid {{ errorField(fields.inner.date()) }}
            }
            @if (hasError(fields.inner.date(), 'invalidFields')) {
              Enter a valid {{ errorFields(fields.inner.date())[0] }} and
              {{ errorFields(fields.inner.date())[1] }}
            }
            @if (hasError(fields.inner.date(), 'requiredField')) {
              Date must include a {{ errorField(fields.inner.date()) }}
            }
            @if (hasError(fields.inner.date(), 'requiredFields')) {
              Date must include a {{ errorFields(fields.inner.date())[0] }} and
              {{ errorFields(fields.inner.date())[1] }}
            }
            @if (hasError(fields.inner.date(), 'invalidDate')) {
              Enter a valid date of birth
            }
            @if (hasError(fields.inner.date(), 'pastDate')) {
              Date must be in the past
            }
            @if (hasError(fields.inner.date(), 'required')) {
              Enter a date for the inner date field
            }
          </lg-validation>
        }
      </lg-signal-date-field>
      <lg-signal-input-field id="validation-sort-code" [submitted]="submitted()">
        Sort Code <lg-hint>Must be 6 digits long, for example 00-00-00</lg-hint>
        @if (showError(fields.sortCode())) {
          <lg-validation>
            @if (hasError(fields.sortCode(), 'required')) {
              Enter a sort code
            }
            @if (hasError(fields.sortCode(), 'pattern')) {
              Enter a valid sort code
            }
          </lg-validation>
        }
        <input lgSignalInput lgSignalSortCode [formField]="fields.sortCode" />
      </lg-signal-input-field>
      <button lg-button type="submit">Submit</button>
    </form>
  `,
})
export class SignalValidationFormExampleComponent {
  readonly model = signal({
    text: '',
    textArea: '',
    select: '',
    radio: '',
    segment: '',
    colours: [] as Array<string>,
    checkbox: false,
    date: '',
    inner: { date: '' },
    sortCode: '',
  });
  readonly submitted = signal(false);
  readonly fields = form(this.model, path => {
    required(path.text);
    minLength(path.text, 4);
    required(path.textArea);
    minLength(path.textArea, 4);
    required(path.select);
    required(path.radio);
    required(path.segment);

    for (const field of [
      path.text,
      path.textArea,
      path.select,
      path.radio,
      path.segment,
    ]) {
      validate(field, ({ value }) =>
        value().toLowerCase() === 'invalid'
          ? { kind: 'invalid' }
          : undefined,
      );
    }

    apply(path.colours, lgRequiredCheckboxGroup);
    required(path.checkbox);
    required(path.date);
    apply(path.date, lgPastDateSchema);
    required(path.inner.date);
    apply(path.inner.date, lgPastDateSchema);
    apply(path.sortCode, lgSortCodeSchema);
  });

  showError(state: ExampleState): boolean {
    return state.invalid() && ((state.dirty() && state.touched()) || this.submitted());
  }

  hasError(state: ExampleState, kind: string): boolean {
    return state.errors().some(error => error.kind === kind);
  }

  errorField(state: ExampleState): string | undefined {
    return state.errors().find(error => error.field)?.field;
  }

  errorFields(state: ExampleState): Array<string> {
    return state.errors().find(error => error.fields)?.fields ?? [];
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);

    const firstInvalid = [
      this.fields.text(),
      this.fields.textArea(),
      this.fields.select(),
      this.fields.radio(),
      this.fields.segment(),
      this.fields.colours(),
      this.fields.checkbox(),
      this.fields.date(),
      this.fields.inner.date(),
      this.fields.sortCode(),
    ].find(field => field.invalid());

    firstInvalid?.focusBoundControl();

    void submit(this.fields, async () => {});
  }
}
