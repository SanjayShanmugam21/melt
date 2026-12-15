import { FiShoppingBag } from 'react-icons/fi';
import Modal from './Modal';

export default function FlavorDialog({ flavor, onClose, onAdd }) {
  return (
    <Modal title={`${flavor.name} details`} onClose={onClose} className="flavor-modal">
      <img src={flavor.image} alt={`${flavor.name} ice cream`} />
      <div className="flavor-modal-copy">
        <p className="flavor-category">{flavor.category}</p>
        <h2>{flavor.name}</h2>
        <p>{flavor.description} Made in small batches with ingredients we feel good about.</p>
        <div className="modal-price">${flavor.price}<small> / pint</small></div>
        <button className="button button-dark" type="button" onClick={() => onAdd(flavor)}>
          Add to your bag <FiShoppingBag />
        </button>
      </div>
    </Modal>
  );
}
