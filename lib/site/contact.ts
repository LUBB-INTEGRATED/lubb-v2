// WhatsApp is the main way to reach LUBB; the booking form is the backup. One number, one helper, so every
// button opens the same chat with a first line that already says what the visitor came for.
import type { Lang } from './types';

export const WHATSAPP_NUMBER = '966544400598';

const OPENER: Record<Lang, (topic?: string) => string> = {
  ar: (topic) => (topic ? `مرحباً لُبّ، أود التحدث عن ${topic}.` : 'مرحباً لُبّ، أود التحدث عن مشروعي.'),
  en: (topic) => (topic ? `Hi LUBB, I'd like to talk about ${topic}.` : "Hi LUBB, I'd like to talk about my project."),
};

/** A wa.me link that opens the LUBB chat with a first message naming the topic (a service, a solution). */
export function waHref(lang: Lang, topic?: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(OPENER[lang](topic))}`;
}
