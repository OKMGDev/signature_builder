const getSignatureTable = () => document.querySelector('.signature-table');

export const stripPhoneDigits = (phone) => (phone || '').replace(/\D/g, '');

/** Local AU landline display: 08 9282 5403 */
export const formatLandline = (value) => {
  let digits = stripPhoneDigits(value);

  if (digits.startsWith('61') && digits.length > 9) {
    digits = `0${digits.slice(2)}`;
  }

  digits = digits.slice(0, 10);

  const groups = [];
  if (digits.length > 0) groups.push(digits.slice(0, 2));
  if (digits.length > 2) groups.push(digits.slice(2, 6));
  if (digits.length > 6) groups.push(digits.slice(6, 10));

  return groups.join(' ');
};

/** Local AU mobile display: 0412 141 642 */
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
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Goon Tycoons Email Signature</title></head><body>${signature.outerHTML}</body></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'goon-tycoons-email-signature.html';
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
