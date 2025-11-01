import './NewBook.css';
import Modal from './Modal';
import ProductForm from './ProductForm';

function NewBook({ add }) {
  return (
    <div className="newButton">
      <Modal btnLabel="New" btnClassName="add-btn">
        {({ onClose }) => <ProductForm add={add} onClose={onClose} />}
      </Modal>
    </div>
  );
}

export default NewBook;
