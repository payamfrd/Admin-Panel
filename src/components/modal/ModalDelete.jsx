// Css
import styles from "./Modal.module.css";

const ModalDelete = ({ product, onClose, onDelete }) => {
  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <h3>حذف محصول</h3>
        <p>آیا از حذف "{product.name}" مطمئن هستید؟</p>

        <div className={styles.actions}>
          <button onClick={onDelete} className={styles.delete}>
            حذف
          </button>
          <button onClick={onClose} className={styles.cancel}>
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalDelete;
