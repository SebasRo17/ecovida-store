// seo.js - Helpers SEO por página
import wixLocation from 'wix-location';
import { seo } from 'wix-seo';

export function setPageSEO({ title, description, keywords = [] }) {
  seo.setTitle(title);
  seo.setMetaTags([
    { name: 'description', content: description },
    { name: 'keywords', content: keywords.join(', ') }
  ]);
}

export function canonicalize() {
  const url = wixLocation.url;
  seo.setLinkTags([{ rel: 'canonical', href: url }]);
}
