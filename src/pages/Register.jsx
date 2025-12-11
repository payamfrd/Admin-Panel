import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "../validation/registerSchema";
import { registerUser } from "../api/authApi";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
// Css
import styles from "./Register.module.css";
// Img
import logo from "../assets/image/Union.svg";

const Register = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    await registerUser(data);
    toast.success("Registered!");
    navigate("/login");
  };

  return (
    <div className={styles.container}>
      <img src={logo} alt="Logo" />

      <h2>ثبت نام</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Username */}
        <input placeholder="نام کاربری" {...register("username")} />
        {errors.username && (
          <p className={styles.error}>{errors.username.message}</p>
        )}

        {/* Password */}
        <input
          placeholder="رمز عبور"
          type="password"
          {...register("password")}
        />
        {errors.password && (
          <p className={styles.error}>{errors.password.message}</p>
        )}

        {/* Confirm Password */}
        <input
          placeholder="تکرار رمز عبور"
          type="password"
          {...register("confirmPassword")}
        />
        {errors.confirmPassword && (
          <p className={styles.error}>{errors.confirmPassword.message}</p>
        )}

        <button>ثبت نام</button>
      </form>

      <Link to="/login">حساب کاربری دارید؟</Link>
    </div>
  );
};

export default Register;
