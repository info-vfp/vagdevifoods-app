import { describe, expect, it } from 'vitest';
import * as C from '../constants';
import { localizeWa, translateMessage } from '../content/whatsapp';

const text = (href: string) => new URL(href).searchParams.get('text') ?? '';

describe('WhatsApp messages in the chosen language', () => {
  const links = Object.entries(C).filter(([k, v]) => k.startsWith('WHATSAPP_') && typeof v === 'string') as [string, string][];

  it('translates every shared WhatsApp link into each language', () => {
    expect(links.length).toBeGreaterThan(5);
    for (const [name, href] of links) {
      for (const lang of ['hi', 'te', 'ta', 'kn', 'ur'] as const) {
        expect(localizeWa(href, lang), `${name} in ${lang}`).not.toBe(href);
      }
    }
  });

  it('keeps the number and carries values such as the variety across', () => {
    const href = C.buildVarietyQuoteLink('JSR / Lachkari Kolam rice');
    const te = localizeWa(href, 'te');
    expect(te.startsWith(`https://wa.me/${C.COMPANY_WHATSAPP_NUMBER}?text=`)).toBe(true);
    expect(text(te)).toContain('JSR / Lachkari Kolam rice');
    expect(text(te)).toContain('ధర');
  });

  it('fills in values the visitor already gave', () => {
    const msg = "Hello, I'd like to order Tamil Express Akshaya Ponni rice.\n• Number of 26 kg bags: 12\n• Delivery city: Chennai";
    expect(translateMessage(msg, 'ta')).toBe('வணக்கம், தமிழ் எக்ஸ்பிரஸ் Akshaya Ponni அரிசி ஆர்டர் செய்ய விரும்புகிறேன்.\n• 26 கிலோ மூட்டைகள்: 12\n• டெலிவரி ஊர்: Chennai');
  });

  it('leaves English and unknown messages alone', () => {
    expect(localizeWa(C.WHATSAPP_HELLO_LINK, 'en')).toBe(C.WHATSAPP_HELLO_LINK);
    const unknown = C.buildWhatsAppLink('Something we never wrote');
    expect(localizeWa(unknown, 'hi')).toBe(unknown);
    expect(localizeWa('https://example.com/?text=Hello%20Vagdevi%20Foods!', 'hi')).toBe('https://example.com/?text=Hello%20Vagdevi%20Foods!');
  });
});
