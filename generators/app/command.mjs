import { asCommand } from 'generator-jhipster';

export default asCommand({
  configs: {
    reactNativeDir: {
      desc: 'Directory of JHipster application',
      cli: {
        type: String,
      },
      scope: 'blueprint',
    },
  },
});
