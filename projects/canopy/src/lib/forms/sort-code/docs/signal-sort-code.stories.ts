import { moduleMetadata } from '@storybook/angular';

import {
  SignalControlExampleComponent,
  renderSignalControlExample,
  signalControlDefaults,
} from '../../validation/docs/signal-control-example';

export default {
  title: 'Patterns/Sort code/Signal Forms',
  tags: [ 'pending' ],
};

export const SortCode = {
  name: 'Sort code',
  decorators: [ moduleMetadata({ imports: [ SignalControlExampleComponent ] }) ],
  args: {
    ...signalControlDefaults,
    label: 'Sort code',
    hint: 'Must be 6 digits long, for example 00-00-00',
  },
  parameters: { controls: { include: [ 'label', 'hint', 'disabled' ] } },
  render: (args: object) => renderSignalControlExample('sort-code', args),
};
