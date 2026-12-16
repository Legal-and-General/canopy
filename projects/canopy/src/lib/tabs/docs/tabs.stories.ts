import { moduleMetadata } from '@storybook/angular';

import { LgCardComponent, LgCardContentComponent } from '../../card';
import { LgColourDirective } from '../../colour';
import type { Colour, ColourTheme } from '../../colour/colour.interface';
import { LgTabsComponent } from '../tabs.component';
import { LgMarginDirective } from '../../spacing';
import { LgTabItemComponent } from '../tab-item/tab-item.component';
import { LgTabItemHeadingComponent } from '../tab-item-heading/tab-item-heading.component';
import { LgTabItemContentComponent } from '../tab-item-content/tab-item-content.component';

export default {
  title: 'Components/Tabs/Examples',
  tags: [ 'updated' ],
  decorators: [
    moduleMetadata({
      imports: [
        LgCardComponent,
        LgCardContentComponent,
        LgColourDirective,
        LgTabsComponent,
        LgMarginDirective,
        LgTabItemComponent,
        LgTabItemHeadingComponent,
        LgTabItemContentComponent,
      ],
    }),
  ],
  argTypes: {
    tabEvent: {
      action: 'Tab click',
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

const template = `
<lg-tabs
  label="Annuities"
  (tabEvent)="tabEvent($event)"
  [lgMarginRight]="'none'"
  [lgMarginBottom]="'none'"
  [lgMarginLeft]="'none'"
>
  @for (tab of tabs; track tab.header) {
    <lg-tab-item>
      <lg-tab-item-heading>{{ tab.header }}</lg-tab-item-heading>
      <lg-tab-item-content>
        <div class="lg-tabs__content-section">{{ tab.content }}</div>
      </lg-tab-item-content>
    </lg-tab-item>
  }
</lg-tabs>
`;

export const StandardTabs = {
  name: 'Tabbed content',
  render: (args: LgTabsComponent) => ({
    props: args,
    template,
  }),
  args: {
    tabs: getDefaultTabsContent(),
  },
  parameters: {
    docs: {
      source: {
        code: template,
      },
    },
  },
};

export const TabsInCard = {
  name: 'Tabbed content in a card',
  render: (args: LgTabsComponent & { mode: Colour; theme: ColourTheme }) => ({
    props: args,
    template: `<lg-card [lgColour]="mode" [lgColourTheme]="theme"><lg-card-content>${template}</lg-card-content></lg-card>`,
  }),
  args: {
    tabs: getDefaultTabsContent(),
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

interface TabStoryItem {
  header: string;
  content: string;
}

function getDefaultTabsContent(): Array<TabStoryItem> {
  return [
    {
      header: 'Tab with long name 1',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi posuere nec leo nec hendrerit. Pellentesque eu lacinia tortor. Donec urna felis, dictum et faucibus et, interdum ut urna. Nam eleifend eleifend mi vel blandit. Morbi rutrum a odio in pharetra. Quisque vitae lacus efficitur, elementum mauris in, porta nisl. Praesent porttitor accumsan ante, sed efficitur nunc placerat in. Etiam non lorem leo. Aenean magna lacus, iaculis at velit non, congue commodo dui. Pellentesque tempus elementum tempor.',
    },
    {
      header: 'Tab 2 with long name',
      content:
        'Maecenas laoreet tristique ligula, mollis ullamcorper est faucibus eget. Aenean quis placerat arcu. Sed efficitur odio nunc, id facilisis orci accumsan eget. Nunc feugiat elit eget imperdiet faucibus. Maecenas faucibus sit amet nisi a ultricies. Donec id scelerisque ante, eget tempus dui. Fusce semper ex eu lorem pellentesque tristique. Proin non augue quis orci lobortis rhoncus. Aliquam quis luctus ipsum. Maecenas vulputate porta mauris, id lacinia turpis feugiat sed. Aenean et commodo elit, a dignissim massa. Fusce facilisis laoreet orci quis vehicula. Curabitur eu lacus vitae libero laoreet hendrerit at quis magna.',
    },
    {
      header: 'Tab 3 with long name',
      content:
        'Phasellus enim sem, dignissim nec ullamcorper id, euismod in magna. Sed at egestas urna. Donec at nibh eros. Pellentesque at nunc in elit egestas pellentesque a quis nunc. Praesent commodo risus in metus tincidunt pretium. Nulla vehicula sem lectus, ac eleifend velit pellentesque a. Proin et varius ante, nec venenatis nulla. Pellentesque pharetra risus lorem, et congue ligula interdum volutpat. Donec ut iaculis metus. Nunc rutrum vestibulum ex nec condimentum. Pellentesque nec volutpat quam. Etiam tortor arcu, eleifend ut ante id, ullamcorper tristique libero. Praesent imperdiet, orci in tincidunt aliquet, quam sapien convallis nunc, non maximus dui lacus sed lacus. Suspendisse ut tortor dui.',
    },
    {
      header: 'Tab 4 with long name',
      content:
        'Pellentesque finibus ac libero ac rutrum. Morbi faucibus, dui et efficitur posuere, urna ipsum vehicula dui, in placerat risus felis et lectus. Vivamus imperdiet nulla nisi, eget varius mi cursus nec. Suspendisse quis risus eleifend, pretium lectus eget, condimentum leo. Aliquam faucibus at mi sit amet volutpat. Nunc nec orci sapien. Duis augue quam, bibendum in enim a, ultricies luctus mi. Aliquam eleifend magna est, eget sagittis massa malesuada quis. Maecenas mattis tortor sit amet mi sagittis, vitae aliquam dui rhoncus. Aenean sed erat eu ante ornare sollicitudin in et est.',
    },
  ];
}
