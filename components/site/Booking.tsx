import type { HomeCopy } from '@/components/home/copy';
import { Acc } from './Acc';
import { BookingForm } from './BookingForm';
import { WhatsAppIcon } from './WhatsAppIcon';

/** The booking section: the headline and WhatsApp on one side, the qualifying form in a glass panel on the other. */
export function Booking({ c, h2, lead, as: H = 'h2' }: { c: HomeCopy; h2?: { text: string; acc?: string }; lead?: string; as?: 'h1' | 'h2' }) {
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
            <a className="btn btn--quiet btn--wa" href={c.whatsapp.href} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              {c.whatsapp.label}
            </a>
            <span className="note">
              <span className="pulse" aria-hidden="true" />
              {c.replyNote}
            </span>
          </div>
        </div>
        <div className="panel book__card" data-spot="">
          <BookingForm c={c} />
        </div>
      </div>
    </section>
  );
}
