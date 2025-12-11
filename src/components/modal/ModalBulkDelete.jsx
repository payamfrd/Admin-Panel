import styles from "./Modal.module.css";

const ModalBulkDelete = ({ count, onClose, onDelete }) => {
  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <h3>حذف گروهی</h3>
        <p>آیا می‌خواهید {count} محصول را حذف کنید؟</p>

        <div className={styles.actions}>
          <button onClick={onDelete} className={styles.delete}>
            حذف
          </button>{" "}
          <button onClick={onClose} className={styles.cancel}>
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalBulkDelete;
