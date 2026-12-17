import { asCommand } from 'generator-jhipster';

import { DEFAULT_ENABLE_DETOX } from '../constants.mjs';

export default asCommand({
  configs: {
    detox: {
      description: 'Generate Detox tests',
      prompt: {
        name: 'detox',
        type: 'confirm',
        message: 'Do you want to enable end-to-end tests with Detox?',
        default: DEFAULT_ENABLE_DETOX,
      },
      scope: 'blueprint',
    },
    defaults: {
      desc: 'Use default options',
      cli: {
        type: Boolean,
      },
      scope: 'none',
    },
    authenticationType: {
      desc: 'Authentication type',
      cli: {
        type: String,
      },
      scope: 'storage',
    },
    baseName: {
      desc: 'Base name',
      cli: {
        type: String,
      },
      scope: 'storage',
    },
    appDir: {
      desc: 'Directory for JHipster application',
      cli: {
        type: String,
      },
      scope: 'blueprint',
    },
    standalone: {
      desc: 'Skip backend',
      cli: {
        type: Boolean,
      },
      scope: 'none',
    },
  },
  import: ['jhipster:git'],
});
