import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import {
  ReactiveFormsModule,
  UntypedFormBuilder,
  UntypedFormGroup,
} from '@angular/forms';
import { moduleMetadata } from '@storybook/angular';

import { ButtonPriority, LgButtonComponent } from '../../../button';
import { LgInputFieldComponent } from '../input-field.component';
import { LgPrefixDirective } from '../../../prefix';
import { LgInputDirective } from '../input.directive';
import { LgSuffixDirective } from '../../../suffix';
import { LgHintComponent } from '../../hint';
import { LgIconComponent } from '../../../icon';
import { LgInputFieldExternalButtonDirective } from '../../input-field-external-button';
import { ReactiveValidationExampleComponent } from '../../validation/docs/reactive-validation-example';

interface Config {
  block?: boolean;
  buttonText?: boolean;
  disabled?: boolean;
  hint?: string | null;
  optional?: boolean;
  icon?: string;
  iconButton?: boolean;
  label?: string;
  showLabel?: boolean;
  showButtonFirstSuffix?: boolean;
  showExternalButton?: boolean;
  showTextPrefix?: boolean;
  showTextSuffix?: boolean;
  size?: number;
  suffix?: string;
}

function createInputStory(args: LgInputFieldComponent) {
  return {
    props: args,
    template: `
      <lg-reactive-form
        (formSubmit)="formSubmit($event)"
        (inputChange)="inputChange($event)"
        [block]="block"
        [buttonText]="buttonText"
        [buttonVariant]="buttonVariant"
        [disabled]="disabled"
        [hint]="hint"
        [optional]="optional"
        [icon]="icon"
        [iconButton]="iconButton"
        [label]="label"
        [showLabel]="showLabel"
        [prefix]="prefix"
        [size]="size"
        [suffix]="suffix"
        [showButtonFirstSuffix]="showButtonFirstSuffix"
        [showExternalButton]="showExternalButton"
        [showTextPrefix]="showTextPrefix"
        [showTextSuffix]="showTextSuffix"
      ></lg-reactive-form>
    `,
  };
}

function setupInputStoryValues(obj, code, config?: Config) {
  obj.args = {
    block: false,
    buttonText: 'search',
    buttonVariant: 'primary',
    disabled: false,
    hint: config?.hint === null
      ? ''
      : 'Please enter your name',
    optional: config?.optional || false,
    icon: 'search',
    label: config?.label || 'Name',
    showLabel: true,
    prefix: '£',
    showButtonFirstSuffix: config?.showButtonFirstSuffix,
    showExternalButton: config?.showExternalButton,
    iconButton: true,
    showTextPrefix: config?.showTextPrefix,
    showTextSuffix: config?.showTextSuffix,
    suffix: '%',
    size: 12,
  };

  obj.parameters = {
    docs: {
      source: {
        code,
      },
    },
  };
}

const inputTemplate = `
<lg-input-field [block]="block" [showLabel]="showLabel">
  {{ label }}
  @if (optional) {
    <span class="lg-label--optional">(optional)</span>
  }
  @if (hint) {
    <lg-hint>{{ hint }}</lg-hint>
  }
  @if (showTextPrefix) {
    <span lgPrefix>{{ prefix }}</span>
  }
  <input lgInput formControlName="name" [size]="size" />
  @if (showButtonFirstSuffix) {
    <button
      lg-button
      lgSuffix
      [iconButton]="true"
      priority="add-on"
    >
      Close
      <lg-icon name="close-spot-outline"></lg-icon>
    </button>
  }
  @if (showExternalButton) {
    <button
      lg-button
      lgInputFieldExternalButton
      [iconButton]="iconButton"
      [priority]="buttonVariant"
    >
      {{ buttonText }}
      @if (iconButton) {
        <lg-icon [name]="icon"></lg-icon>
      }
    </button>
  }
  @if (showTextSuffix && !showButtonFirstSuffix) {
    <span lgSuffix>{{ suffix }}</span>
  }
</lg-input-field>
`;

const textareaTemplate = `
<lg-input-field>
  Description
  <lg-hint>Drag the lower-right corner to resize this text area.</lg-hint>
  <textarea lgInput rows="4"></textarea>
</lg-input-field>
`;

@Component({
  selector: 'lg-reactive-form',
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit(form)">${inputTemplate}</form>
  `,
  imports: [
    ReactiveFormsModule,
    LgInputFieldComponent,
    LgPrefixDirective,
    LgSuffixDirective,
    LgInputDirective,
    LgButtonComponent,
    LgIconComponent,
    LgHintComponent,
    LgInputFieldExternalButtonDirective,
  ],
})
class ReactiveFormComponent {
  fb = inject(UntypedFormBuilder);

  @Input()
  set disabled(disabled: boolean) {
    if (disabled === true) {
      this.form.controls.name.disable();
    } else {
      this.form.controls.name.enable();
    }
  }
  get disabled(): boolean {
    return this.form.controls.name.disabled;
  }

  @Input() block: boolean;
  @Input() buttonText: string;
  @Input() buttonVariant: ButtonPriority;
  @Input() hint: string;
  @Input() optional: boolean;
  @Input() icon: string;
  @Input() iconButton: boolean;
  @Input() label: string;
  @Input() showLabel: boolean;
  @Input() prefix: string;
  @Input() showButtonFirstSuffix: boolean;
  @Input() showExternalButton: boolean;
  @Input() showTextPrefix: boolean;
  @Input() showTextSuffix: boolean;
  @Input() size: number;
  @Input() suffix: string;

  @Output() inputChange: EventEmitter<void> = new EventEmitter();
  @Output() formSubmit: EventEmitter<void> = new EventEmitter();

  form: UntypedFormGroup;

  constructor() {
    this.form = this.fb.group({ name: { value: '', disabled: false } });
    this.form.valueChanges.subscribe(val => this.inputChange.emit(val));
  }

  onSubmit(event) {
    this.formSubmit.emit(event);
  }
}

export default {
  title: 'Components/Forms/Text input/Examples',
  tags: [ 'updated' ],
  component: LgInputFieldComponent,
  decorators: [
    moduleMetadata({
      imports: [ ReactiveFormComponent ],
    }),
  ],
  argTypes: {
    formSubmit: {
      action: 'submit',
      table: {
        disable: true,
      },
    },
    inputChange: {
      action: 'change',
      table: {
        disable: true,
      },
    },
    id: {
      table: {
        disable: true,
      },
    },
    showLabel: {
      description: 'Show or visually hide the label.',
      table: {
        defaultValue: {
          summary: true,
        },
      },
    },
    block: {
      description: 'Property to make the input full width (for small screens only).',
      table: {
        defaultValue: {
          summary: false,
        },
      },
    },
    class: {
      table: {
        disable: true,
      },
    },
    buttonText: {
      table: {
        disable: true,
      },
    },
    buttonVariant: {
      table: {
        disable: true,
      },
    },
    icon: {
      table: {
        disable: true,
      },
    },
    prefix: {
      table: {
        disable: true,
      },
    },
    showButtonFirstSuffix: {
      table: {
        disable: true,
      },
    },
    showExternalButton: {
      table: {
        disable: true,
      },
    },
    iconButton: {
      table: {
        disable: true,
      },
    },
    showTextPrefix: {
      table: {
        disable: true,
      },
    },
    showTextSuffix: {
      table: {
        disable: true,
      },
    },
    suffix: {
      table: {
        disable: true,
      },
    },
    ngAfterContentInit: {
      table: {
        disable: true,
      },
    },
    ngOnDestroy: {
      table: {
        disable: true,
      },
    },
    onFocusIn: {
      table: {
        disable: true,
      },
    },
    onFocusOut: {
      table: {
        disable: true,
      },
    },
    onMouseOut: {
      table: {
        disable: true,
      },
    },
    onMouseOver: {
      table: {
        disable: true,
      },
    },
    buttonElement: {
      table: {
        disable: true,
      },
    },
  },
};

export const Standard = {
  name: 'Standard',
  render: (args: LgInputFieldComponent) => createInputStory(args),
};
setupInputStoryValues(Standard, inputTemplate);

export const WithButtonSuffix = {
  name: 'With button suffix',
  render: (args: LgInputFieldComponent) => createInputStory(args),
};

setupInputStoryValues(WithButtonSuffix, inputTemplate, {
  showButtonFirstSuffix: true,
});

export const WithTextSuffix = {
  name: 'With text suffix',
  render: (args: LgInputFieldComponent) => createInputStory(args),
};

setupInputStoryValues(WithTextSuffix, inputTemplate, {
  showTextSuffix: true,
  label: 'Amount',
  hint: null,
});

export const WithMultipleButtonSuffixes = {
  name: 'With multiple buttons suffixes',
  render: (args: LgInputFieldComponent) => createInputStory(args),
};

setupInputStoryValues(WithMultipleButtonSuffixes, inputTemplate, {
  showButtonFirstSuffix: true,
  showExternalButton: true,
});

export const WithTextPrefix = {
  name: 'With text prefix',
  render: (args: LgInputFieldComponent) => createInputStory(args),
};

setupInputStoryValues(WithTextPrefix, inputTemplate, {
  showTextPrefix: true,
  label: 'Amount',
  hint: null,
});

export const ResizableTextarea = {
  name: 'Resizable textarea',
  render: () => ({
    template: textareaTemplate,
  }),
  decorators: [
    moduleMetadata({
      imports: [ LgInputFieldComponent, LgInputDirective, LgHintComponent ],
    }),
  ],
  parameters: {
    docs: {
      source: {
        code: textareaTemplate,
      },
    },
  },
};

export const ReactiveValidation = {
  decorators: [ moduleMetadata({ imports: [ ReactiveValidationExampleComponent ] }) ],
  render: () => ({ template: '<lg-reactive-validation-example kind="input" />' }),
};
