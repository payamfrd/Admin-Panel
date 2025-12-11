import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { updateProduct } from "../../api/productsApi";
import { toast } from "react-toastify";
import styles from "./Modal.module.css";

const ModalEdit = ({ product, onClose, onSuccess }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: product.name,
      price: product.price,
      quantity: product.quantity,
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => updateProduct(id, data),
    onSuccess: () => {
      toast.success("محصول با موفقیت ویرایش شد ✔️");
      onSuccess();
      onClose();
    },
  });

  const submit = (form) => {
    updateMutation.mutate({ id: product.id, data: form });
  };

  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <h3>ویرایش محصول</h3>

        <form onSubmit={handleSubmit(submit)}>
          {/* Name */}
          <input
            {...register("name", { required: "نام محصول الزامی است" })}
            placeholder="نام محصول"
          />
          {errors.name && <p className={styles.error}>{errors.name.message}</p>}

          {/* Price */}
          <input
            {...register("price", { required: "قیمت الزامی است" })}
            placeholder="قیمت"
            type="number"
          />
          {errors.price && (
            <p className={styles.error}>{errors.price.message}</p>
          )}

          {/* Quantity */}
          <input
            {...register("quantity", { required: "موجودی الزامی است" })}
            placeholder="موجودی"
            type="number"
          />
          {errors.quantity && (
            <p className={styles.error}>{errors.quantity.message}</p>
          )}

          <div className={styles.actions}>
            <button type="submit" className={styles.confirm}>
              ذخیره
            </button>
            <button type="button" onClick={onClose} className={styles.cancel}>
              انصراف
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalEdit;
