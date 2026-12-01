import React from 'react';
import COMPANY, { DIVIDER, FONT, INK, SIGNATURE_STYLES } from './constants/companyData';
import { toTelHref } from './utils/signatureUtils';

// Every rule is inline: email clients drop <style> blocks and classes, so the
// copied markup has to carry its own styling. bgcolor + backgroundColor are
// both set so dark-mode clients keep a white signature plate.
const TABLE_RESET = { borderCollapse: 'collapse', borderSpacing: 0 };
const WHITE = '#ffffff';
const CELL_WHITE = { backgroundColor: WHITE };

const LOGO_LINK = {
  border: 0,
  outline: 'none',
  display: 'inline-block',
  lineHeight: 0,
  textDecoration: 'none',
  backgroundColor: WHITE
};

const ContactLink = ({ href, children }) => {
  if (!href) return <span style={SIGNATURE_STYLES.link}>{children}</span>;
  const opensInNewTab = href.startsWith('http');
  return (
    <a
      href={href}
      style={SIGNATURE_STYLES.link}
      {...(opensInNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span style={{ color: INK }}>{children}</span>
    </a>
  );
};

const SignatureTable = ({ name, job, phone, mobile, email }) => {
  const { logo, cellarDoor, headOffice } = COMPANY;
  const nameDisplay = (name || '').trim() || 'Your Name';
  const jobDisplay = (job || '').trim() || 'Job Title';
  const phoneDisplay = (phone || '').trim();
  const mobileDisplay = (mobile || '').trim();
  const emailDisplay = (email || '').trim();
  const phoneHref = toTelHref(phoneDisplay);
  const mobileHref = toTelHref(mobileDisplay);

  return (
    <table
      className="signature-table"
      cellPadding="0"
      cellSpacing="0"
      border="0"
      width={580}
      bgcolor={WHITE}
      role="presentation"
      style={{
        ...TABLE_RESET,
        fontFamily: FONT,
        textAlign: 'left',
        color: INK,
        width: '580px',
        backgroundColor: WHITE
      }}
    >
      <tbody>
        <tr>
          <td
            valign="middle"
            width="170"
            bgcolor={WHITE}
            style={{
              ...CELL_WHITE,
              verticalAlign: 'middle',
              width: '170px',
              padding: '0 20px 0 0'
            }}
          >
            <a href={logo.href} target="_blank" rel="noopener noreferrer" style={LOGO_LINK}>
              <img
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                border="0"
                style={{
                  display: 'block',
                  width: `${logo.width}px`,
                  height: `${logo.height}px`,
                  border: 0,
                  outline: 'none',
                  textDecoration: 'none',
                  backgroundColor: WHITE
                }}
              />
            </a>
          </td>
          <td
            width="1"
            height="150"
            bgcolor={DIVIDER}
            style={{
              width: '1px',
              height: '150px',
              backgroundColor: DIVIDER,
              fontSize: '1px',
              lineHeight: '1px',
              padding: '0',
              border: 0
            }}
          >
            &nbsp;
          </td>
          <td
            width="18"
            bgcolor={WHITE}
            style={{
              ...CELL_WHITE,
              width: '18px',
              fontSize: '1px',
              lineHeight: '1px',
              padding: '0'
            }}
          >
            &nbsp;
          </td>
          <td
            valign="top"
            width="391"
            bgcolor={WHITE}
            style={{
              ...CELL_WHITE,
              verticalAlign: 'top',
              width: '391px',
              padding: '0'
            }}
          >
            <table
              cellPadding="0"
              cellSpacing="0"
              border="0"
              width="391"
              bgcolor={WHITE}
              role="presentation"
              style={{ ...TABLE_RESET, ...CELL_WHITE, width: '391px' }}
            >
              <tbody>
                <tr>
                  <td
                    bgcolor={WHITE}
                    style={{
                      ...SIGNATURE_STYLES.name,
                      ...CELL_WHITE,
                      padding: '0 0 2px 0'
                    }}
                  >
                    {nameDisplay}
                  </td>
                </tr>
                <tr>
                  <td
                    bgcolor={WHITE}
                    style={{
                      ...SIGNATURE_STYLES.job,
                      ...CELL_WHITE,
                      padding: '0 0 12px 0'
                    }}
                  >
                    {jobDisplay}
                  </td>
                </tr>
                {(phoneDisplay || mobileDisplay) && (
                  <tr>
                    <td
                      bgcolor={WHITE}
                      style={{
                        ...CELL_WHITE,
                        padding: emailDisplay ? '0 0 4px 0' : '0 0 10px 0'
                      }}
                    >
                      <table
                        cellPadding="0"
                        cellSpacing="0"
                        border="0"
                        role="presentation"
                        style={TABLE_RESET}
                      >
                        <tbody>
                          <tr>
                            {phoneDisplay ? (
                              <td
                                bgcolor={WHITE}
                                style={{
                                  ...SIGNATURE_STYLES.contact,
                                  ...CELL_WHITE,
                                  padding: mobileDisplay ? '0 14px 0 0' : '0',
                                  whiteSpace: 'nowrap'
                                }}
                              >
                                <b style={SIGNATURE_STYLES.label}>T :</b>
                                {' '}
                                <ContactLink href={phoneHref}>{phoneDisplay}</ContactLink>
                              </td>
                            ) : null}
                            {mobileDisplay ? (
                              <td
                                bgcolor={WHITE}
                                style={{
                                  ...SIGNATURE_STYLES.contact,
                                  ...CELL_WHITE,
                                  padding: '0',
                                  whiteSpace: 'nowrap'
                                }}
                              >
                                <b style={SIGNATURE_STYLES.label}>M :</b>
                                {' '}
                                <ContactLink href={mobileHref}>{mobileDisplay}</ContactLink>
                              </td>
                            ) : null}
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                )}
                {emailDisplay ? (
                  <tr>
                    <td
                      bgcolor={WHITE}
                      style={{
                        ...SIGNATURE_STYLES.contact,
                        ...CELL_WHITE,
                        padding: '0 0 10px 0',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      <b style={SIGNATURE_STYLES.label}>E :</b>
                      {' '}
                      <ContactLink href={`mailto:${emailDisplay}`}>{emailDisplay}</ContactLink>
                    </td>
                  </tr>
                ) : null}
                <tr>
                  <td
                    bgcolor={WHITE}
                    style={{
                      ...SIGNATURE_STYLES.sectionLabel,
                      ...CELL_WHITE,
                      padding: '0 0 2px 0'
                    }}
                  >
                    {cellarDoor.label}
                  </td>
                </tr>
                <tr>
                  <td
                    bgcolor={WHITE}
                    style={{
                      ...SIGNATURE_STYLES.address,
                      ...CELL_WHITE,
                      padding: '0 0 8px 0'
                    }}
                  >
                    {cellarDoor.address}
                  </td>
                </tr>
                <tr>
                  <td
                    bgcolor={WHITE}
                    style={{
                      ...SIGNATURE_STYLES.sectionLabel,
                      ...CELL_WHITE,
                      padding: '0 0 2px 0'
                    }}
                  >
                    {headOffice.label}
                  </td>
                </tr>
                <tr>
                  <td
                    bgcolor={WHITE}
                    style={{
                      ...SIGNATURE_STYLES.address,
                      ...CELL_WHITE,
                      padding: '0'
                    }}
                  >
                    {headOffice.address}
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
        <tr>
          <td
            colSpan="4"
            bgcolor={WHITE}
            style={{
              ...SIGNATURE_STYLES.disclaimer,
              ...CELL_WHITE,
              padding: '14px 0 0 0'
            }}
          >
            {COMPANY.disclaimer}
          </td>
        </tr>
      </tbody>
    </table>
  );
};

export default SignatureTable;
