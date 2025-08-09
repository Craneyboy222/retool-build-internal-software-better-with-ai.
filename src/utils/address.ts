/* Address utilities */

export function validateAddress(address: any): boolean {
  if (!address.street || !address.city || !address.zip || !address.country) {
    return false;
  }
  // Basic validation for US ZIP codes
  const zipRegex = /^\d{5}(-\d{4})?$/;
  return zipRegex.test(address.zip);
}

export function formatAddress(address: any): string {
  return `${address.street}, ${address.city}, ${address.state || ''} ${address.zip}, ${address.country}`.trim();
}