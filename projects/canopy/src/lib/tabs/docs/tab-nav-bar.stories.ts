import { moduleMetadata } from '@storybook/angular';

import { LgCardComponent, LgCardContentComponent } from '../../card';
import { LgColourDirective } from '../../colour';
import type { Colour, ColourTheme } from '../../colour/colour.interface';
import { LgTabsComponent } from '../tabs.component';
import { LgTabNavBarComponent } from '../tab-nav-bar/tab-nav-bar.component';
import { LgTabNavBarLinkDirective } from '../tab-nav-bar/tab-nav-bar-link.directive';
import { LgTabNavContentComponent } from '../tab-nav-content/tab-nav-content.component';

export default {
  title: 'Components/Tabs/Examples',
  tags: [ 'updated' ],
  component: LgTabsComponent,
  decorators: [
    moduleMetadata({
      imports: [
        LgCardComponent,
        LgCardContentComponent,
        LgColourDirective,
        LgTabNavBarComponent,
        LgTabNavBarLinkDirective,
        LgTabNavContentComponent,
      ],
    }),
  ],
  argTypes: {
    onClick: {
      action: 'Tab nav link click',
      table: {
        disable: true,
      },
    },
    tabEvent: {
      table: {
        disable: true,
      },
    },
    label: {
      table: {
        disable: true,
      },
    },
    class: {
      table: {
        disable: true,
      },
    },
    selectedTabNavIndex: {
      table: {
        disable: true,
      },
    },
    id: {
      table: {
        disable: true,
      },
    },
    isKeyboardEvent: {
      table: {
        disable: true,
      },
    },
    selectedIndex: {
      table: {
        disable: true,
      },
    },
    blur: {
      table: {
        disable: true,
      },
    },
    keyboardNavigation: {
      table: {
        disable: true,
      },
    },
    navigateToTab: {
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
    setTabs: {
      table: {
        disable: true,
      },
    },
    tabQueryList: {
      table: {
        disable: true,
      },
    },
  },
};

function getTemplate(preventDefault?: boolean) {
  return `
<lg-tab-nav-bar label="Tabbed navigation demo">
  @for (tab of tabs; track $index; let i = $index) {
    <a lgTabNavBarLink href="" (click)="${
  preventDefault
    ? '$event.preventDefault();'
    : ''
}onClick($event)" id="tabbed-nav-{{i}}" [isActive]="i === selectedTabNavIndex">{{tab}}</a>
  }
</lg-tab-nav-bar>

<lg-tab-nav-content [selectedTabId]="'tabbed-nav-' + selectedTabNavIndex">
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi posuere nec leo nec hendrerit. Pellentesque eu lacinia tortor. Donec urna felis, dictum et faucibus et, interdum ut urna. Nam eleifend eleifend mi vel blandit. Morbi rutrum a odio in pharetra. Quisque vitae lacus efficitur, elementum mauris in, porta nisl. Praesent porttitor accumsan ante, sed efficitur nunc placerat in. Etiam non lorem leo. Aenean magna lacus, iaculis at velit non, congue commodo dui. Pellentesque tempus elementum tempor.</p>
</lg-tab-nav-content>
  `;
}

export const TabNavBar = {
  name: 'Tabbed navigation',
  render: (args: LgTabsComponent) => ({
    props: args,
    template: getTemplate(true),
  }),
  args: {
    tabs: [ 'Tab 1', 'Tab 2', 'Tab 3', 'Tab 4' ],
    selectedTabNavIndex: 1,
  },
  parameters: {
    docs: {
      source: {
        code: getTemplate(),
      },
    },
  },
};

export const TabNavBarInCard = {
  name: 'Tabbed navigation in a card',
  render: (args: LgTabsComponent & { mode: Colour; theme: ColourTheme }) => ({
    props: args,
    template: `<lg-card [lgColour]="mode" [lgColourTheme]="theme"><lg-card-content>${getTemplate(true)}</lg-card-content></lg-card>`,
  }),
  args: {
    tabs: [
      'Tab 1 long title',
      'Tab 2 long title',
      'Tab 3 long title',
      'Tab 4 long title',
    ],
    selectedTabNavIndex: 1,
    mode: 'blue',
    theme: 'neutral-inverse',
  },
  argTypes: {
    mode: {
      options: [ 'blue', 'green', 'red', 'yellow' ],
      control: { type: 'select' },
      description: 'The colour mode applied to the card.',
    },
    theme: {
      options: [ 'neutral', 'neutral-inverse', 'subtle', 'bold' ],
      control: { type: 'select' },
      description: 'The theme applied to the card colour mode.',
    },
  },
  globals: {
    backgrounds: { value: 'off-white' },
  },
  parameters: {
    backgrounds: { disable: true },
  },
};
