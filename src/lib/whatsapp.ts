import { call, deepLink, share, textMessage, tracked, type UtmParams, web } from 'open-zap';

export type { UtmParams };

export const LINK_VARIANTS = [
  'wa',
  'api',
  'deepLink',
  'web',
  'call',
  'share',
  'shortCode',
] as const;

export type LinkVariant = (typeof LINK_VARIANTS)[number];

export interface WhatsAppLinkInput {
  phone?: string;
  shortCode?: string;
  text?: string;
  utm?: UtmParams;
  variant: LinkVariant;
}

export const MAX_MESSAGE_LENGTH = 4096;
export const VARIANTS_REQUIRING_PHONE: readonly LinkVariant[] = [
  'wa',
  'api',
  'deepLink',
  'web',
  'call',
];
export const VARIANTS_SUPPORTING_TEXT: readonly LinkVariant[] = [
  'wa',
  'api',
  'deepLink',
  'web',
  'share',
];
export const VARIANTS_SUPPORTING_UTM: readonly LinkVariant[] = ['api'];

export function sanitizeShortCode(raw: string | undefined): string {
  if (!raw) return '';

  return raw.replace(/[^A-Z0-9]/gi, '').toUpperCase();
}

function buildUrl(input: WhatsAppLinkInput): string {
  const { phone = '', text, utm, variant } = input;

  switch (variant) {
    case 'api':
      return tracked({ phone, text, utm });
    case 'call':
      return call({ phone });
    case 'deepLink':
      return deepLink({ phone, text });
    case 'share':
      return share({ text: text ?? '' });
    case 'shortCode': {
      const shortCode = sanitizeShortCode(input.shortCode);

      return shortCode ? `https://wa.me/message/${shortCode}` : '';
    }
    case 'wa':
      return textMessage({ phone, text });
    case 'web':
      return web({ phone, text });
    default: {
      const _exhaustive: never = variant;

      throw new Error(`Unknown WhatsApp link variant: ${String(_exhaustive)}`);
    }
  }
}

/**
 * Build a WhatsApp URL with `open-zap`. Returns an empty string while the input
 * is not yet valid (e.g. missing/incomplete phone or blank share text), so the
 * preview only shows links that are actually usable.
 */
export function buildWhatsAppUrl(input: WhatsAppLinkInput): string {
  try {
    return buildUrl(input);
  } catch {
    return '';
  }
}

export function variantRequiresPhone(variant: LinkVariant): boolean {
  return VARIANTS_REQUIRING_PHONE.includes(variant);
}

export function variantSupportsText(variant: LinkVariant): boolean {
  return VARIANTS_SUPPORTING_TEXT.includes(variant);
}

export function variantSupportsUtm(variant: LinkVariant): boolean {
  return VARIANTS_SUPPORTING_UTM.includes(variant);
}

export function variantRequiresShortCode(variant: LinkVariant): boolean {
  return variant === 'shortCode';
}
