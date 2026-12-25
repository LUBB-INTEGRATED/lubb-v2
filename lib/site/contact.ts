// WhatsApp is the main way to reach LUBB; the booking form is the backup. One number, one helper, so every
// button opens the same chat with a first line that already says what the visitor came for. The number and accounts here
// are the starting values; the admin can change them, and give a market its own number.
import type { Lang } from './types';

export const WHATSAPP_NUMBER = '966544400598';

export const SOCIALS = [
  { name: 'Instagram', href: 'https://www.instagram.com/lubbintegrated' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@lubbintegrated' },
  { name: 'Facebook', href: 'https://www.facebook.com/lubbintegrated' },
];

const OPENER: Record<Lang, (topic?: string) => string> = {
  ar: (topic) => (topic ? `مرحباً لُبّ، أود التحدث عن ${topic}.` : 'مرحباً لُبّ، أود التحدث عن مشروعي.'),
  en: (topic) => (topic ? `Hi LUBB, I'd like to talk about ${topic}.` : "Hi LUBB, I'd like to talk about my project."),
};

/** A wa.me link that opens a chat with this number, with a first message naming the topic (a service, a solution).
 *  Server components use waHref in lib/site/links.ts, which fills in the current market's number and language. */
export function waLink(number: string, lang: Lang, topic?: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(OPENER[lang](topic))}`;
}

/** 966544400598 → '+966 54 440 0598'. Other countries: grouped in threes from the end. */
export function showNumber(number: string): string {
  const sa = /^966(\d{2})(\d{3})(\d{4})$/.exec(number);
  if (sa) return `+966 ${sa[1]} ${sa[2]} ${sa[3]}`;
  const cc = /^(971|31|44|1|20|\d{2})(\d+)$/.exec(number);
  return cc ? `+${cc[1]} ${cc[2].replace(/\B(?=(\d{3})+$)/g, ' ')}` : `+${number}`;
}
