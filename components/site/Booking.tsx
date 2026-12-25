import { formProps, waHref } from '@/lib/site/links';
import { site } from '@/lib/site/market-context';
import type { Heading } from '@/lib/site/types';
import { Acc } from './Acc';
import { BookingForm } from './BookingForm';
import { WaButton } from './WhatsAppIcon';

/** The contact section: the headline and the WhatsApp button (the main way in) on one side, the form as the backup in a
 *  glass panel on the other. topic: what the WhatsApp chat opens about. */
export function Booking({ h2, lead, topic, as: H = 'h2' }: { h2?: Heading; lead?: string; topic?: string; as?: 'h1' | 'h2' }) {
  const { copy: c } = site();
  const head = h2 ?? c.booking.h2;
  return (
    <section className="sec book" id="booking" aria-labelledby="booking-h">
      <div className="wrap book__grid">
        <div className="book__intro">
          <H id="booking-h" className="book__h2">
            <Acc text={head.text} word={head.acc} />
          </H>
          <p className="lead">{lead ?? c.booking.lead}</p>
          <div className="book__alt">
            <WaButton href={waHref(topic)} label={c.whatsapp.label} />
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
          <BookingForm f={formProps()} />
        </div>
      </div>
    </section>
  );
}

Booking.sectionId = 'booking';
