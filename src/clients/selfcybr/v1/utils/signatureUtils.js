const getSignatureTable = () => document.querySelector('.signature-table');

export const stripPhoneDigits = (phone) => (phone || '').replace(/\D/g, '');

/** Local AU mobile display: 0410 418 555 */
export const formatMobile = (value) => {
  let digits = stripPhoneDigits(value);

  if (digits.startsWith('61') && digits.length > 9) {
    digits = `0${digits.slice(2)}`;
  }

  digits = digits.slice(0, 10);

  const groups = [];
  if (digits.length > 0) groups.push(digits.slice(0, 4));
  if (digits.length > 4) groups.push(digits.slice(4, 7));
  if (digits.length > 7) groups.push(digits.slice(7, 10));

  return groups.join(' ');
};

/** tel: link with digits only — no spaces */
export const toTelHref = (phone) => {
  const digits = stripPhoneDigits(phone);
  if (!digits) return null;
  return `tel:${digits}`;
};

export const normalizeBookingUrl = (value) => {
  const trimmed = (value || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
};

/** Accept full URLs or bare linkedin.com/in/... paths */
export const normalizeLinkedInUrl = (value) => {
  const trimmed = (value || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^linkedin\.com\//i.test(trimmed)) return `https://www.${trimmed}`;
  if (/^\/in\//i.test(trimmed)) return `https://www.linkedin.com${trimmed}`;
  if (/^in\//i.test(trimmed)) return `https://www.linkedin.com/${trimmed}`;
  return `https://${trimmed}`;
};

/** Compact display text for LinkedIn links in the signature */
export const linkedInDisplayText = (value) => {
  const url = normalizeLinkedInUrl(value);
  if (!url) return '';
  return url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
};

export const copySignatureToClipboard = () => {
  const signature = getSignatureTable();
  if (!signature) return false;

  try {
    const temporaryContainer = document.createElement('div');
    temporaryContainer.contentEditable = true;
    temporaryContainer.innerHTML = signature.outerHTML;
    temporaryContainer.style.position = 'fixed';
    temporaryContainer.style.left = '-9999px';
    document.body.appendChild(temporaryContainer);

    const range = document.createRange();
    range.selectNodeContents(temporaryContainer);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    const success = document.execCommand('copy');

    selection.removeAllRanges();
    document.body.removeChild(temporaryContainer);
    return success;
  } catch (error) {
    console.error('Failed to copy signature:', error);
    return false;
  }
};

export const downloadSignatureAsHTML = () => {
  const signature = getSignatureTable();
  if (!signature) return false;

  try {
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>SelfCybr Email Signature</title></head><body>${signature.outerHTML}</body></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'selfcybr-email-signature.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
  } catch (error) {
    console.error('Failed to download signature:', error);
    return false;
  }
};
