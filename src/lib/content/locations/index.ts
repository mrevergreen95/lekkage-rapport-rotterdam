import type { PageContent } from '@/lib/content/types';

export type LocationPageContent = PageContent & {
  metaTitle: string;
  metaDescription: string;
};

export const locationContent: Record<string, PageContent> = {};
