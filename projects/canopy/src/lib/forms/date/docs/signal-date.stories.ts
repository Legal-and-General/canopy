import { moduleMetadata } from '@storybook/angular';

import {
  SignalControlExampleComponent,
  renderSignalControlExample,
  signalControlDefaults,
} from '../../validation/docs/signal-control-example';

export default {
  title: 'Patterns/Date input/Signal Forms',
  tags: [ 'pending' ],
};

export const DateInput = {
  name: 'Date input',
  decorators: [ moduleMetadata({ imports: [ SignalControlExampleComponent ] }) ],
  args: { ...signalControlDefaults, label: 'Date of birth' },
  parameters: { controls: { include: [ 'label', 'disabled', 'focus' ] } },
  render: (args: object) => renderSignalControlExample('date', args),
};
