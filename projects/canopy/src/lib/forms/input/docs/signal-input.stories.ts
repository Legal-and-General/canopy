import { Component, input, signal } from '@angular/core';
import { FormField, disabled, form } from '@angular/forms/signals';
import { moduleMetadata } from '@storybook/angular';

import { LgButtonComponent } from '../../../button';
import { LgIconComponent } from '../../../icon';
import { LgPrefixDirective } from '../../../prefix';
import { LgSuffixDirective } from '../../../suffix';
import { LgHintComponent } from '../../hint';
import { LgInputFieldExternalButtonDirective } from '../../input-field-external-button';
import { LgSignalInputDirective, LgSignalInputFieldComponent } from '../../signal-input';

const template = `
  <lg-signal-input-field [block]="block()" [showLabel]="showLabel()">
    {{ label() }}
    @if (optional()) { <span class="lg-label--optional">(optional)</span> }
    @if (hint()) { <lg-hint>{{ hint() }}</lg-hint> }
    @if (!textarea() && prefix()) { <span lgPrefix>{{ prefix() }}</span> }
    @if (textarea()) {
      <textarea lgSignalInput [formField]="fields.value" rows="4"></textarea>
    } @else {
      <input lgSignalInput [formField]="fields.value" [size]="size()" />
    }
    @if (!textarea() && showButtonFirstSuffix()) {
      <button lg-button lgSuffix type="button" [iconButton]="true" priority="add-on">
        Close<lg-icon name="close-spot-outline" />
      </button>
    }
    @if (!textarea() && showExternalButton()) {
      <button lg-button lgInputFieldExternalButton type="button" [iconButton]="true" priority="primary">
        search<lg-icon name="search" />
      </button>
    }
    @if (!textarea() && suffix() && !showButtonFirstSuffix()) {
      <span lgSuffix>{{ suffix() }}</span>
    }
  </lg-signal-input-field>
`;

@Component({
  selector: 'lg-signal-input-variants-example',
  imports: [
    FormField,
    LgButtonComponent,
    LgIconComponent,
    LgPrefixDirective,
    LgSuffixDirective,
    LgHintComponent,
    LgInputFieldExternalButtonDirective,
    LgSignalInputDirective,
    LgSignalInputFieldComponent,
  ],
  template,
})
class SignalInputVariantsExampleComponent {
  readonly block = input(false);
  readonly disabled = input(false);
  readonly hint = input('Please enter your name');
  readonly label = input('Name');
  readonly optional = input(false);
  readonly prefix = input('');
  readonly showButtonFirstSuffix = input(false);
  readonly showExternalButton = input(false);
  readonly showLabel = input(true);
  readonly size = input(12);
  readonly suffix = input('');
  readonly textarea = input(false);
  readonly model = signal({ value: '' });
  readonly fields = form(this.model, path => {
    disabled(path.value, () => this.disabled());
  });
}

export default {
  title: 'Components/Forms/Text input/Signal Forms',
  tags: [ 'updated' ],
  decorators: [ moduleMetadata({ imports: [ SignalInputVariantsExampleComponent ] }) ],
  args: {
    block: false,
    disabled: false,
    hint: 'Please enter your name',
    label: 'Name',
    optional: false,
    prefix: '',
    showButtonFirstSuffix: false,
    showExternalButton: false,
    showLabel: true,
    size: 12,
    suffix: '',
    textarea: false,
  },
  argTypes: {
    prefix: { table: { disable: true } },
    showButtonFirstSuffix: { table: { disable: true } },
    showExternalButton: { table: { disable: true } },
    suffix: { table: { disable: true } },
    textarea: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: [ 'block', 'disabled', 'hint', 'label', 'optional', 'showLabel', 'size' ],
    },
    docs: {
      source: { code: template },
    },
  },
};

type SignalInputFlag = 'showButtonFirstSuffix' | 'showExternalButton' | 'textarea';

interface SignalInputVariant extends Partial<Record<SignalInputFlag, boolean>> {
  label?: string;
  hint?: string;
  prefix?: string;
  suffix?: string;
}

function render(args: object, variant: SignalInputVariant = {}) {
  const flag = (name: SignalInputFlag) => {
    const value = variant[name];

    return value === undefined
      ? name
      : value
        ? 'true'
        : 'false';
  };

  return {
    props: { ...args, ...variant },
    template: `
        <lg-signal-input-variants-example
          [block]="block" [disabled]="disabled" [hint]="hint" [label]="label"
          [optional]="optional" [prefix]="prefix"
          [showButtonFirstSuffix]="${flag('showButtonFirstSuffix')}"
          [showExternalButton]="${flag('showExternalButton')}"
          [showLabel]="showLabel"
          [size]="size" [suffix]="suffix" [textarea]="${flag('textarea')}"
        />
      `,
  };
}

export const Standard = { name: 'Standard', render };
export const WithButtonSuffix = {
  name: 'With button suffix',
  render: (args: object) => render(args, { showButtonFirstSuffix: true }),
};
export const WithTextSuffix = {
  name: 'With text suffix',
  render: (args: object) => render(args, { suffix: '%', label: 'Amount', hint: '' }),
};
export const WithMultipleButtonSuffixes = {
  name: 'With multiple buttons suffixes',
  render: (args: object) =>
    render(args, { showButtonFirstSuffix: true, showExternalButton: true }),
};
export const WithTextPrefix = {
  name: 'With text prefix',
  render: (args: object) => render(args, { prefix: '£', label: 'Amount', hint: '' }),
};
export const ResizableTextarea = {
  name: 'Resizable textarea',
  render: (args: object) =>
    render(args, {
      textarea: true,
      label: 'Description',
      hint: 'Drag the lower-right corner to resize this text area.',
    }),
};
