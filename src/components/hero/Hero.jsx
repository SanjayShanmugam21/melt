import { FiArrowDownRight, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import HeroSequence from './HeroSequence';

export default function Hero({ trackRef, scrollProgressRef, progressBarRef, heroStep }) {
  return (
    <div className="hero-scroll-track" ref={trackRef} id="home">
      <section className="hero-section">
        <div className="hero-grain" />
        <div className="hero-stage-canvas" aria-hidden="true">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <HeroSequence scrollProgressRef={scrollProgressRef} />
        </div>
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> SMALL BATCH. BIG FEELING.</p>
          <h1>Experience<br />the art of <em>ice cream.</em></h1>
          <p className="hero-intro">
            Silky Madagascan vanilla, glossy dark fudge, burnt caramel ribbons, and wild berries—suspended in mid-air.
          </p>
          <div className="hero-actions">
            <a className="button button-cream" href="#flavours">
              Explore flavours <FiArrowRight />
            </a>
            <a className="text-link" href="#about">
              Discover our story <FiArrowUpRight />
            </a>
          </div>
          <div className="hero-note">
            <div className="avatar-stack" aria-hidden="true"><i>J</i><i>A</i><i>M</i></div>
            <span>Loved by <strong>12,000+</strong> happy humans</span>
          </div>
        </div>
        <span className="hero-side-note">SCOOPED WITH LOVE<br />EST. 2018</span>
        <div className="hero-sticker"><span>100%</span><small>real<br />ingredients</small></div>
        <div className="hero-bottom">
          <span>MADE FRESH DAILY IN SMALL BATCHES</span>
          <a href="#flavours" aria-label="Scroll to our flavours"><FiArrowDownRight /></a>
          <div className="hero-scroll-cue">
            <span>SCROLL TO MELT</span>
            <div className="hero-scroll-trackbar" aria-hidden="true">
              <span ref={progressBarRef} />
            </div>
          </div>
        </div>
        <div className="hero-index">0{heroStep} <span>/</span> 04</div>
      </section>
    </div>
  );
}
