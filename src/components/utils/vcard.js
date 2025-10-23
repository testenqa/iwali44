export const downloadVCard = (customers, filename = 'customers.vcf') => {
  const vcfContent = customers.map(customer => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${customer.name || ''}`,
      `TEL:${customer.phone || ''}`,
      customer.email ? `EMAIL:${customer.email}` : '',
      customer.address ? `ADR:${customer.address}` : '',
      customer.name_hi ? `NICKNAME:${customer.name_hi}` : '',
      'END:VCARD'
    ].filter(line => line !== '').join('\n');
    
    return vcard;
  }).join('\n');

  const blob = new Blob([vcfContent], { type: 'text/vcard' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};
