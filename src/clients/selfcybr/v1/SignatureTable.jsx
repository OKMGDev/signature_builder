import React from 'react';
import COMPANY, { FONT, INK, SIGNATURE_STYLES } from './constants/companyData';
import {
  linkedInDisplayText,
  normalizeBookingUrl,
  normalizeLinkedInUrl,
  toTelHref
} from './utils/signatureUtils';

const TABLE_RESET = { borderCollapse: 'collapse', borderSpacing: 0 };
const WHITE = '#ffffff';

const SignatureTable = ({
  name,
  job,
  email,
  mobile,
  linkedIn,
  bookingLink,
  flexibleHours
}) => {
  const { logo } = COMPANY;
  const nameDisplay = (name || '').trim() || 'Your Name';
  const jobDisplay = (job || '').trim() || 'Job Title';
  const emailDisplay = (email || '').trim();
  const mobileDisplay = (mobile || '').trim();
  const noteDisplay = (flexibleHours || '').trim() || COMPANY.flexibleHours;
  const bookingUrl = normalizeBookingUrl(bookingLink);
  const linkedInUrl = normalizeLinkedInUrl(linkedIn);
  const linkedInText = linkedInDisplayText(linkedIn);
  const mobileHref = toTelHref(mobileDisplay);

  return (
    <table
      className="signature-table"
      cellPadding="0"
      cellSpacing="0"
      border="0"
      width={520}
      bgcolor={WHITE}
      style={{
        ...TABLE_RESET,
        fontFamily: FONT,
        textAlign: 'left',
        color: INK,
        width: '520px',
        maxWidth: '520px',
        backgroundColor: WHITE
      }}
    >
      <tbody>
        <tr>
          <td style={{ ...SIGNATURE_STYLES.name, padding: '0 0 2px 0' }}>
            {nameDisplay}
          </td>
        </tr>
        <tr>
          <td style={{ ...SIGNATURE_STYLES.job, padding: '0 0 10px 0' }}>
            {jobDisplay}
          </td>
        </tr>
        <tr>
          <td style={{ padding: '0 0 10px 0' }}>
            <a
              href={COMPANY.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                border: 0,
                outline: 'none',
                textDecoration: 'none',
                display: 'inline-block',
                lineHeight: 0
              }}
            >
              <img
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                style={{
                  width: `${logo.width}px`,
                  height: 'auto',
                  maxWidth: '180px',
                  display: 'block',
                  border: 0
                }}
              />
            </a>
          </td>
        </tr>
        {emailDisplay ? (
          <tr>
            <td style={{ ...SIGNATURE_STYLES.contact, padding: '0' }}>
              <b style={SIGNATURE_STYLES.label}>E:</b>{' '}
              <a href={`mailto:${emailDisplay}`} style={SIGNATURE_STYLES.link}>
                {emailDisplay}
              </a>
            </td>
          </tr>
        ) : null}
        {mobileDisplay ? (
          <tr>
            <td style={{ ...SIGNATURE_STYLES.contact, padding: '0' }}>
              <b style={SIGNATURE_STYLES.label}>M:</b>{' '}
              {mobileHref ? (
                <a href={mobileHref} style={SIGNATURE_STYLES.link}>
                  {mobileDisplay}
                </a>
              ) : (
                <span style={SIGNATURE_STYLES.link}>{mobileDisplay}</span>
              )}
            </td>
          </tr>
        ) : null}
        <tr>
          <td
            style={{
              ...SIGNATURE_STYLES.contact,
              padding: linkedInUrl ? '0' : '0 0 10px 0'
            }}
          >
            <b style={SIGNATURE_STYLES.label}>W:</b>{' '}
            <a
              href={COMPANY.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={SIGNATURE_STYLES.link}
            >
              {COMPANY.website}
            </a>
          </td>
        </tr>
        {linkedInUrl ? (
          <tr>
            <td style={{ ...SIGNATURE_STYLES.contact, padding: '0 0 10px 0' }}>
              <b style={SIGNATURE_STYLES.label}>LI:</b>{' '}
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={SIGNATURE_STYLES.link}
              >
                {linkedInText}
              </a>
            </td>
          </tr>
        ) : null}
        <tr>
          <td style={{ ...SIGNATURE_STYLES.company, padding: '0 0 12px 0' }}>
            {COMPANY.legalName} | ABN: {COMPANY.abn}
          </td>
        </tr>
        <tr>
          <td style={{ ...SIGNATURE_STYLES.note, padding: '0 0 12px 0' }}>
            {noteDisplay}
          </td>
        </tr>
        {bookingUrl ? (
          <tr>
            <td style={{ padding: '0' }}>
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={SIGNATURE_STYLES.booking}
              >
                {COMPANY.bookingLabel}
              </a>
            </td>
          </tr>
        ) : null}
      </tbody>
    </table>
  );
};

export default SignatureTable;
