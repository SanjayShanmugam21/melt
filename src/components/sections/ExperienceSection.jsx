import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';

export default function ExperienceSection() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-image reveal">
        <img
          src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1500&q=88"
          alt="Handcrafted ice cream served with fresh ingredients"
          loading="lazy"
        />
        <div className="image-caption">
          <span>01 / THE MAKING</span>
          <span>A slower kind of delicious.</span>
        </div>
        <div className="image-stamp">MADE<br /><em>by hand</em></div>
      </div>
      <div className="experience-copy reveal">
        <p className="eyebrow"><span /> THE MELT METHOD</p>
        <h2>Good things<br />take <em>their time.</em></h2>
        <p>
          We start with milk from our favourite little dairy, then churn every batch low and slow. The result? A ridiculously creamy scoop with room for all the good stuff.
        </p>
        <div className="experience-points">
          <div>
            <span>01</span>
            <p><strong>Real ingredients</strong><small>Nothing you can't pronounce.</small></p>
            <FiArrowUpRight />
          </div>
          <div>
            <span>02</span>
            <p><strong>Made from scratch</strong><small>Every batch, every single day.</small></p>
            <FiArrowUpRight />
          </div>
          <div>
            <span>03</span>
            <p><strong>Always the good milk</strong><small>From happy, local cows.</small></p>
            <FiArrowUpRight />
          </div>
        </div>
        <a href="#about" className="button button-dark">
          Get to know us <FiArrowRight />
        </a>
      </div>
    </section>
  );
}
