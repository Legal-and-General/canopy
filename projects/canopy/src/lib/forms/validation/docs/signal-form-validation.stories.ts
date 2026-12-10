import { Component, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { moduleMetadata } from '@storybook/angular';

import { LgSignalInputDirective, LgSignalInputFieldComponent } from '../../signal-input';
import { LgValidationComponent } from '../validation.component';
import { LgValidationWrapperDirective } from '../validation-wrapper.directive';

import { SignalValidationFormExampleComponent } from './signal-validation-form-example';

@Component({
  selector: 'lg-signal-example-error',
  template: '<ng-content />',
})
class SignalExampleErrorComponent {}

const wrapperTemplate = `
  <lg-signal-input-field>
      Username
      <lg-signal-example-error lgValidationWrapper>
        <lg-validation>Enter a username</lg-validation>
      </lg-signal-example-error>
      <input lgSignalInput [formField]="fields.username" />
  </lg-signal-input-field>
`;

@Component({
  selector: 'lg-signal-validation-example',
  imports: [
    FormField,
    LgSignalInputDirective,
    LgSignalInputFieldComponent,
    LgValidationComponent,
    LgValidationWrapperDirective,
    SignalExampleErrorComponent,
  ],
  template: wrapperTemplate,
})
class SignalValidationExampleComponent {
  readonly model = signal({ username: '' });
  readonly fields = form(this.model, path => required(path.username));
}

export default {
  title: 'Components/Forms/Form validation/Signal Forms',
  tags: [ 'updated' ],
  decorators: [
    moduleMetadata({
      imports: [
        LgValidationComponent,
        SignalValidationExampleComponent,
        SignalValidationFormExampleComponent,
      ],
    }),
  ],
};

export const FormValidation = {
  name: 'Form validation',
  render: () => ({ template: '<lg-signal-validation-form />' }),
};

export const Validation = {
  args: {
    content: 'Enter a username',
    status: 'error',
    statusTheme: 'neutral',
    showIcon: true,
  },
  argTypes: {
    status: {
      control: 'select',
      options: [ 'generic', 'info', 'success', 'warning', 'error' ],
    },
  },
  render: (args: object) => ({
    props: args,
    template:
      '<lg-validation [status]="status" [statusTheme]="statusTheme" [showIcon]="showIcon">{{ content }}</lg-validation>',
  }),
};

export const ValidationWrapper = {
  name: 'Validation wrapper',
  render: () => ({ template: '<lg-signal-validation-example />' }),
  parameters: { docs: { source: { code: wrapperTemplate } } },
};
