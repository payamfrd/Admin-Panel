import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProduct } from "../../api/productsApi";
import { toast } from "react-toastify";
import styles from "./Modal.module.css";

const ModalCreate = ({ onClose }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);

      toast.success("محصول جدید با موفقیت ایجاد شد.");

      reset();
      onClose();
    },
  });

  const submit = (form) => {
    createMutation.mutate(form);
  };

  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <h2>افزودن محصول جدید</h2>

        <form onSubmit={handleSubmit(submit)}>
          {/* Name */}
          <input
            placeholder="نام کالا"
            {...register("name", { required: "نام کالا الزامی است" })}
          />
          {errors.name && <p className={styles.error}>{errors.name.message}</p>}

          {/* Price */}
          <input
            type="number"
            placeholder="قیمت"
            {...register("price", { required: "قیمت الزامی است" })}
          />
          {errors.price && (
            <p className={styles.error}>{errors.price.message}</p>
          )}

          {/* Quantity */}
          <input
            type="number"
            placeholder="موجودی"
            {...register("quantity", { required: "موجودی الزامی است" })}
          />
          {errors.quantity && (
            <p className={styles.error}>{errors.quantity.message}</p>
          )}

          <div className={styles.actions}>
            <button type="submit" className={styles.confirm}>
              ایجاد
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

export default ModalCreate;
