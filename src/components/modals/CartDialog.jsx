import { FiArrowRight, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi';
import { CONTACT_EMAIL } from '@/data/flavors';
import Modal from './Modal';

export default function CartDialog({ items, subtotal, onClose, onChange }) {
  const orderSummary = items
    .map((item) => `${item.quantity} x ${item.name} — $${item.price * item.quantity}`)
    .join('\n');
  const checkoutHref = `mailto:${CONTACT_EMAIL}?subject=MELT%20order&body=${encodeURIComponent(
    `Hi MELT,\n\nI'd like to order:\n${orderSummary}\n\nSubtotal: $${subtotal}.00\n\nPlease let me know pickup and delivery options.`,
  )}`;

  return (
    <Modal title="Your shopping bag" onClose={onClose} className="cart-modal">
      <p className="eyebrow"><span /> SOMETHING GOOD IS COMING</p>
      <h2>Your little<br /><em>ice cream haul.</em></h2>
      {items.length === 0 ? (
        <div className="empty-cart">
          <FiShoppingBag />
          <p>Your bag is taking a little break.</p>
          <button type="button" className="text-link" onClick={onClose}>
            Go find your flavour <FiArrowRight />
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <div className="cart-item" key={item.name}>
                <img src={item.image} alt="" />
                <div>
                  <strong>{item.name}</strong>
                  <small>${item.price} / pint</small>
                </div>
                <div className="quantity-control">
                  <button
                    type="button"
                    onClick={() => onChange(item.name, -1)}
                    aria-label={`Remove one ${item.name}`}
                  >
                    <FiMinus />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => onChange(item.name, 1)}
                    aria-label={`Add one ${item.name}`}
                  >
                    <FiPlus />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-total"><span>Subtotal</span><strong>${subtotal}.00</strong></div>
          <a className="button button-dark checkout-button" href={checkoutHref}>
            Let's make it official <FiArrowRight />
          </a>
          <p className="cart-footnote">Pickup and delivery options at checkout. Keep it cool.</p>
        </>
      )}
    </Modal>
  );
}
