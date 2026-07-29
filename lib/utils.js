export const formatPrice = (price) => {
  if (!price && price !== 0) return '';
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
};

export const stripHtml = (html) => {
  if (!html) return '';

  let text = html.replace(/<br\s*\/?>/gi, ' ');
  text = text.replace(/<[^>]*>/g, '');
  text = text.replace(/&amp;/g, '&');

  const entities = {
    '&amp;': '&',
    '&nbsp;': ' ',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&apos;': "'",
    '&#8211;': '–',
    '&ndash;': '–',
    '&#8212;': '—',
    '&mdash;': '—',
    '&#8216;': "'",
    '&#8217;': "'",
    '&#8220;': '"',
    '&#8221;': '"',
    '&laquo;': '«',
    '&raquo;': '»',
    '&bull;': '•',
    '&reg;': '®',
    '&copy;': '©',
    '&#39;': "'",
  };
  text = text.replace(/&[^;]+;/g, (match) => entities[match] || match);
  text = text.replace(/\s{2,}/g, ' ').trim();

  return text;
};