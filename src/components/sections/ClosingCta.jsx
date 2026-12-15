import { FiArrowUpRight } from 'react-icons/fi';
import { CONTACT_EMAIL } from '@/data/flavors';

export default function ClosingCta() {
  return (
    <section className="closing-cta" id="contact">
      <div className="cta-sparkle sparkle-left">✳</div>
      <div className="cta-sparkle sparkle-right">✳</div>
      <p className="eyebrow"><span /> YOUR NEXT HAPPY PLACE</p>
      <h2>Save room<br />for <em>something good.</em></h2>
      <p>Find a scoop shop, meet your next favourite flavour, or just say hello.</p>
      <a className="button button-cream" href={`mailto:${CONTACT_EMAIL}`}>
        Come say hello <FiArrowUpRight />
      </a>
    </section>
  );
}
