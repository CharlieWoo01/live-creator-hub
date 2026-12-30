import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { categories } from './src/config/categories';
import { site } from './src/config/site';

// Astro does not load .env files before evaluating this config.
if (existsSync('.env')) loadEnvFile('.env');

export default defineConfig({
  // `||` rather than `??`: CI passes empty strings when a value does not apply.
  site: process.env.PUBLIC_SITE_URL || 'http://localhost:4321',
  // GitHub Pages serves project sites from /<repo>; everywhere else uses the root.
  base: process.env.BASE_PATH || '/',
  integrations: [
    starlight({
      title: site.name,
      description: site.description,
      locales: { root: { label: 'English', lang: site.locale } },
      customCss: ['@fontsource-variable/inter', './src/styles/global.css'],
      logo: { src: './src/assets/logo.svg', alt: '' },
      sidebar: categories.map(({ slug, title }) => ({
        label: title,
        items: [{ autogenerate: { directory: slug } }],
      })),
      components: {
        Footer: './src/components/Footer.astro',
        Head: './src/components/Head.astro',
        Header: './src/components/Header.astro',
        Hero: './src/components/home/Hero.astro',
        PageFrame: './src/components/PageFrame.astro',
        PageTitle: './src/components/PageTitle.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
      },
      lastUpdated: true,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
