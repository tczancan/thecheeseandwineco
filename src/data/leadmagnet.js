// The free download offered at sign-up. Swap it when the season changes.
// The file lives in public/guides/ under a name that isn't linked anywhere except after sign-up and in the welcome email.
export const leadMagnet = {
  until: '2027-01-06',
  name: 'The Christmas Board',
  pitch: 'Join and get our free Christmas board guide, for a summer or a winter Christmas.',
  file: '/guides/the-christmas-board-tcwc-2026.pdf',
};
const today = new Date().toISOString().slice(0, 10);
export const activeLeadMagnet = today <= leadMagnet.until ? leadMagnet : null;
