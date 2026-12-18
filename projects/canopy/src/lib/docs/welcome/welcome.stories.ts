import { Meta, moduleMetadata } from '@storybook/angular';

import { DocsWelcomePageComponent } from './welcome.component';

export default {
  title: 'Welcome',
  parameters: {
    backgrounds: { disable: true },
    outline: { disable: true },
    docs: {
      toc: { disable: true },
    },
  },
  decorators: [
    moduleMetadata({
      imports: [ DocsWelcomePageComponent ],
    }),
  ],
  // !dev tag removes a story/component from the sidebar (See: https://github.com/storybookjs/storybook/pull/26634)
  tags: [ '!dev' ],
} as Meta;

export const WelcomeStory = {
  name: '[Hidden] Welcome page',
  render: (args: DocsWelcomePageComponent) => ({
    props: args,
    template: '<lg-docs-welcome-page></lg-docs-welcome-page>',
  }),
};
