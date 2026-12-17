import type { HomeCopy } from '@/components/home/copy';
import { Acc } from './Acc';
import { BookingForm } from './BookingForm';
import { WaButton } from './WhatsAppIcon';
import { waHref } from '@/lib/site/contact';

/** The contact section: the headline and the WhatsApp button (the main way in) on one side, the form as the backup in a
 *  glass panel on the other. topic: what the WhatsApp chat opens about. */
export function Booking({ c, h2, lead, topic, as: H = 'h2' }: { c: HomeCopy; h2?: { text: string; acc?: string }; lead?: string; topic?: string; as?: 'h1' | 'h2' }) {
  const head = h2 ?? { text: c.booking.h2, acc: c.acc.booking };
  return (
    <section className="sec book" id="booking" aria-labelledby="booking-h">
      <div className="wrap book__grid">
        <div className="book__intro">
          <H id="booking-h" className="book__h2">
            <Acc text={head.text} word={head.acc} />
          </H>
          <p className="lead">{lead ?? c.booking.lead}</p>
          <div className="book__alt">
            <WaButton href={waHref(c.lang, topic)} label={c.whatsapp.label} />
            <span className="note">
              <span className="pulse" aria-hidden="true" />
              {c.replyNote}
            </span>
          </div>
        </div>
        <div className="panel book__card" data-spot="">
          <p className="book__formhead">
            <b>{c.form.head}</b> {c.form.lead}
          </p>
          <BookingForm c={c} />
        </div>
      </div>
    </section>
  );
}

Booking.sectionId = 'booking';
