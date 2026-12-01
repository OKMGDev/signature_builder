import { asset } from './assets';

export const INK = '#000000';
export const MUTED = '#828282';
export const LABEL = '#969696';
export const DISCLAIMER = '#4f4f4f';
export const DIVIDER = '#DEDEDE';
export const FONT = 'Arial, Helvetica, sans-serif';

const WEBSITE_URL = 'https://www.goontycoons.com.au/';

export const COMPANY = {
  name: 'Goon Tycoons',
  website: 'goontycoons.com.au',
  websiteUrl: WEBSITE_URL,
  phone: '08 9282 5403',
  logo: {
    src: asset('logo.jpg'),
    alt: 'Goon Tycoons',
    href: WEBSITE_URL,
    width: 150,
    height: 57
  },
  cellarDoor: {
    // Baked uppercase — Outlook ignores text-transform on pasted signatures.
    label: 'CELLAR DOOR:',
    address: '1071 Wildwood Road, Yallingup WA 6282'
  },
  headOffice: {
    label: 'HEAD OFFICE:',
    address: 'Level 1, 32 Ord Street, West Perth WA 6005'
  },
  disclaimer:
    'The contents of this email and any attachments are confidential and may only be read by the intended recipient.'
};

export const SIGNATURE_STYLES = {
  name: {
    fontFamily: FONT,
    fontSize: '16px',
    lineHeight: '20px',
    fontWeight: 'bold',
    color: INK,
    padding: '0'
  },
  job: {
    fontFamily: FONT,
    fontSize: '12px',
    lineHeight: '16px',
    color: MUTED,
    padding: '0'
  },
  contact: {
    fontFamily: FONT,
    fontSize: '12px',
    lineHeight: '16px',
    color: INK,
    padding: '0'
  },
  label: {
    fontFamily: FONT,
    fontSize: '12px',
    lineHeight: '16px',
    color: INK,
    fontWeight: 'bold'
  },
  link: {
    fontFamily: FONT,
    fontSize: '12px',
    lineHeight: '16px',
    color: INK,
    textDecoration: 'none'
  },
  sectionLabel: {
    fontFamily: FONT,
    fontSize: '10px',
    lineHeight: '12px',
    fontWeight: 'bold',
    color: LABEL,
    padding: '0'
  },
  address: {
    fontFamily: FONT,
    fontSize: '12px',
    lineHeight: '16px',
    color: INK,
    padding: '0'
  },
  disclaimer: {
    fontFamily: FONT,
    fontSize: '10px',
    lineHeight: '14px',
    fontStyle: 'italic',
    color: DISCLAIMER,
    padding: '0'
  }
};

export default COMPANY;
