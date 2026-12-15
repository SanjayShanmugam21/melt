import { FiArrowUpRight } from 'react-icons/fi';
import { FLAVORS } from '@/data/flavors';
import FlavorCard from './FlavorCard';
import SectionHeading from './SectionHeading';

export default function FlavorsSection({ onDetails }) {
  return (
    <section className="flavors-section section-pad" id="flavours">
      <div className="flavors-topline"><span>THE GOOD STUFF</span><span>01 — 05</span></div>
      <SectionHeading
        kicker="A LITTLE SOMETHING FOR EVERYONE"
        title={<>Meet your new<br /><em>favourite scoop.</em></>}
        description="Five thoughtful flavours. No shortcuts, no funny business. Just really, really good ice cream."
      />
      <div className="flavor-grid">
        {FLAVORS.map((flavor) => (
          <FlavorCard key={flavor.id} flavor={flavor} onDetails={onDetails} />
        ))}
      </div>
      <a className="all-flavors-link" href="#contact">
        Want the full scoop? Find a MELT near you <FiArrowUpRight />
      </a>
    </section>
  );
}
