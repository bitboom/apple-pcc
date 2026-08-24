import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://bitboom.github.io',
  base: '/apple-pcc',
  integrations: [
    starlight({
      title: 'Apple PCC Atlas',
      description: 'Source-backed Korean analysis of Apple Private Cloud Compute.',
      defaultLocale: 'root',
      locales: { root: { label: '한국어', lang: 'ko' } },
      social: [{ icon: 'github', label: 'apple-pcc', href: 'https://github.com/bitboom/apple-pcc' }],
      sidebar: [
        { label: '시작', items: [{ label: 'Atlas 개요', slug: 'index' }, { label: '검토 가이드', slug: 'review-guide' }] },
        {
          label: 'Apple Private Cloud Compute',
          items: [
            { label: 'CVE-2026-20685 분석', slug: 'projects/apple-pcc/cve-2026-20685' },
            { label: '백서', slug: 'projects/apple-pcc/whitepaper' },
            { label: '기술 부록', slug: 'projects/apple-pcc/technical-appendix' },
            { label: '출처와 근거', slug: 'projects/apple-pcc/evidence' },
            { label: '검토 노트', slug: 'projects/apple-pcc/review-notes' },
          ],
        },
      ],
      customCss: ['./src/styles/global.css'],
    }),
  ],
});
