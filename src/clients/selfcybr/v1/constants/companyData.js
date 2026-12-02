import { asset } from './assets';

export const INK = '#000000';
export const MUTED = '#5b6270';
export const ACCENT = '#E86100';
export const FONT = 'Arial, Helvetica, sans-serif';

const WEBSITE_URL = 'https://www.selfcybr.com/';

export const COMPANY = {
  name: 'SelfCybr',
  legalName: 'SELFCYBR PTY LTD',
  abn: '37 684 885 836',
  phone: '08 6206 0800',
  website: 'selfcybr.com',
  websiteUrl: WEBSITE_URL,
  logo: {
    src: asset('logo.png'),
    alt: 'SelfCybr',
    width: 180,
    height: 44
  },
  flexibleHours:
    "I work flexible hours, so you might get emails from me at odd times. There's no expectation that you'll respond outside your usual hours. Reply whenever it suits you.",
  bookingLabel: 'Book time to meet with me'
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
    fontSize: '13px',
    lineHeight: '18px',
    color: INK,
    padding: '0'
  },
  contact: {
    fontFamily: FONT,
    fontSize: '13px',
    lineHeight: '20px',
    color: INK,
    padding: '0'
  },
  label: {
    fontFamily: FONT,
    fontSize: '13px',
    lineHeight: '20px',
    color: INK,
    fontWeight: 'bold'
  },
  link: {
    fontFamily: FONT,
    fontSize: '13px',
    lineHeight: '20px',
    color: INK,
    textDecoration: 'none'
  },
  divider: {
    fontFamily: FONT,
    fontSize: '13px',
    lineHeight: '20px',
    color: INK,
    padding: '0 6px'
  },
  company: {
    fontFamily: FONT,
    fontSize: '12px',
    lineHeight: '18px',
    color: INK,
    padding: '0'
  },
  note: {
    fontFamily: FONT,
    fontSize: '12px',
    lineHeight: '17px',
    color: MUTED,
    fontStyle: 'italic',
    padding: '0'
  },
  booking: {
    fontFamily: FONT,
    fontSize: '13px',
    lineHeight: '18px',
    color: ACCENT,
    textDecoration: 'underline',
    fontWeight: 'bold'
  }
};

export default COMPANY;
