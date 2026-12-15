import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';

export default function FlavorCard({ flavor, onDetails }) {
  return (
    <article className="flavor-card reveal">
      <button
        className="flavor-image-button"
        type="button"
        onClick={() => onDetails(flavor)}
        aria-label={`View ${flavor.name} details`}
      >
        <img src={flavor.image} alt={`${flavor.name} artisan ice cream`} loading="lazy" />
        <span className="flavor-number">{flavor.number}</span>
        <span className="image-arrow"><FiArrowUpRight /></span>
      </button>
      <div className="flavor-info">
        <div>
          <p className="flavor-category">{flavor.category}</p>
          <h3>{flavor.name}</h3>
          <p className="flavor-description">{flavor.description}</p>
        </div>
        <span className="flavor-price">${flavor.price}<small> / pint</small></span>
      </div>
      <button className="flavor-details" type="button" onClick={() => onDetails(flavor)}>
        Meet this flavour <FiArrowRight />
      </button>
    </article>
  );
}
