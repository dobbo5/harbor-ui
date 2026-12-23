import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-themes', '@storybook/addon-a11y', './factory/preset.mjs'],
  framework: '@storybook/react-vite',
  features: { componentsManifest: true },
}

export default config
