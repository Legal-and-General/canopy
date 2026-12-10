import { Meta, moduleMetadata } from '@storybook/angular';
import { Component, inject, Input } from '@angular/core';

import { LgModalComponent } from '../modal.component';
import { LgModalTriggerDirective } from '../modal-trigger/modal-trigger.directive';
import { LgModalHeaderComponent } from '../modal-header/modal-header.component';
import { LgModalBodyComponent } from '../modal-body/modal-body.component';
import { LgModalFooterComponent } from '../modal-footer/modal-footer.component';
import { LgModalBodyTimerComponent } from '../modal-body-timer/modal-body-timer.component';
import { LgModalService } from '../modal.service';
import { LgButtonComponent, LgButtonGroupComponent } from '../../button';
import { LgColourDirective } from '../../colour';
import type { Colour, ColourTheme } from '../../colour/colour.interface';

const colours = [ 'blue', 'green', 'red', 'yellow' ];
const themes = [ 'neutral', 'neutral-inverse', 'subtle', 'bold' ];

const template = `
<button lgModalTrigger="modal-story" lg-button type="button" priority="secondary">Open modal</button>
<lg-modal
  id="modal-story"
  [lgColour]="colour"
  [lgColourTheme]="theme"
  [closeOnOverlayClick]="closeOnOverlayClick">
  <lg-modal-header [headingLevel]="headingLevel">You'll be logged out soon</lg-modal-header>
  <lg-modal-body>
    For your security, we'll automatically log you out in a few minutes.
    <lg-modal-body-timer timer="90"><span class="lg-font-size-1 lg-padding__left--1">remaining</span></lg-modal-body-timer>
  </lg-modal-body>
  <lg-modal-footer>
    <lg-button-group>
      <button lg-button lgMarginBottom="none" priority="primary" type="button" (click)="closeModal()">Stay logged in</button>
      <button lg-button lgMarginBottom="none" priority="secondary" type="button" (click)="closeModal()">Log out</button>
    </lg-button-group>
  </lg-modal-footer>
</lg-modal>
`;

@Component({
  selector: 'lg-modal-wrapper',
  template,
  standalone: true,
  imports: [
    LgModalComponent,
    LgModalTriggerDirective,
    LgModalHeaderComponent,
    LgModalBodyComponent,
    LgModalFooterComponent,
    LgModalBodyTimerComponent,
    LgButtonComponent,
    LgButtonGroupComponent,
    LgColourDirective,
  ],
})
class ModalWrapperComponent {
  private modalService = inject(LgModalService);

  @Input() headingLevel = 2;
  @Input() closeOnOverlayClick = true;
  @Input() colour: Colour = 'blue';
  @Input() theme: ColourTheme = 'neutral';

  closeModal(): void {
    this.modalService.close('modal-story');
  }
}

export default {
  title: 'Components/Modal/Examples',
  tags: [ 'updated' ],
  // TODO use subcomponents and define argTypes once this issue is resolved: https://github.com/storybookjs/storybook/issues/14710
  // subcomponents: { LgModalHeaderComponent,LgModalBodyComponent, LgModalBodyTimerComponent },
  decorators: [
    moduleMetadata({
      imports: [ ModalWrapperComponent ],
    }),
  ],
  parameters: {
    backgrounds: { disable: true },
    themes: { disable: true },
  },
  argTypes: {
    headingLevel: {
      options: [ '1', '2', '3', '4', '5', '6' ],
      description: 'The level of the modal heading.',
      table: {
        type: {
          summary: '1,2,3,4,5,6',
        },
      },
      control: {
        type: 'select',
      },
    },
    closeOnOverlayClick: {
      description: 'Whether the modal should close when the overlay is clicked.',
      table: {
        type: {
          summary: 'boolean',
        },
        defaultValue: {
          summary: 'true',
        },
      },
      control: {
        type: 'boolean',
      },
    },
    colour: {
      options: colours,
      description: 'The colour mode to apply to the modal.',
      table: {
        type: {
          summary: 'blue | green | red | yellow',
        },
      },
      control: {
        type: 'select',
      },
    },
    theme: {
      options: themes,
      description: 'The theme to apply to the modal colour mode.',
      table: {
        type: {
          summary: 'neutral | neutral-inverse | subtle | bold',
        },
        defaultValue: {
          summary: 'neutral',
        },
      },
      control: {
        type: 'select',
      },
    },
    id: {
      table: {
        disable: true,
      },
    },
    closed: {
      table: {
        disable: true,
      },
    },
    closedOverlayClick: {
      table: {
        disable: true,
      },
    },
    closedEscKey: {
      table: {
        disable: true,
      },
    },
    open: {
      table: {
        disable: true,
      },
    },
    class: {
      table: {
        disable: true,
      },
    },
    isOpen: {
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
    ngOnInit: {
      table: {
        disable: true,
      },
    },
    onKeydown: {
      table: {
        disable: true,
      },
    },
    onModalClick: {
      table: {
        disable: true,
      },
    },
    onOverlayClick: {
      table: {
        disable: true,
      },
    },
    subscription: {
      table: {
        disable: true,
      },
    },
    modalBodyComponent: {
      table: {
        disable: true,
      },
    },
    modalHeaderComponent: {
      table: {
        disable: true,
      },
    },
  },
} as Meta;

export const StandardModal = {
  name: 'Modal',
  render: (args: ModalWrapperComponent) => ({
    props: args,
    template:
      '<lg-modal-wrapper [headingLevel]="headingLevel" [closeOnOverlayClick]="closeOnOverlayClick" [colour]="colour" [theme]="theme"></lg-modal-wrapper>',
  }),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }));
  },
  args: {
    headingLevel: 2,
    closeOnOverlayClick: true,
    colour: 'blue',
    theme: 'neutral',
  },
  parameters: {
    docs: {
      source: {
        code: template,
      },
    },
    percy: {
      waitForSelector: '.lg-card',
    },
  },
};
