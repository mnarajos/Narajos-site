// Pages rebuilt from pinned source copies take the site's current footer copyright.
export const currentFooter = text => typeof text === 'string'
 ? text.replaceAll('© 2026 <strong>Narajos</strong>', '© 2027 <strong>Marco F Narajos</strong>')
 : text;
