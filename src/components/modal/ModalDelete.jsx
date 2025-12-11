// Css
import styles from "./Modal.module.css";
// Img
import img from "../../assets/image/Close.svg";

const ModalDelete = ({ product, onClose, onDelete }) => {
  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <img src={img} alt="Delete Img" className={styles.deleteImg} />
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
