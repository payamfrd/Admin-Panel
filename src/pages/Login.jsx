import { useNavigate, useLocation, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../validation/loginSchema";
import { useAuth } from "../hooks/useAuth";
import { loginUser } from "../api/authApi";
import { toast } from "react-toastify";
// Css
import styles from "./Login.module.css";
// Img
import logo from "../assets/image/Union.svg";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || "/";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      const res = await loginUser(data);
      login(res.data.token);
      navigate(redirectTo);
    } catch (error) {
      toast.error("نام کاربری یا رمز عبور اشتباه است");
    }
  };

  return (
    <div className={styles.container}>
      <img src={logo} alt="Logo" />
      <h2>ورود</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input placeholder="نام کاربری" {...register("username")} />
        {errors.username && (
          <p className={styles.error}>{errors.username.message}</p>
        )}

        <input
          placeholder="رمز عبور"
          type="password"
          {...register("password")}
        />
        {errors.password && (
          <p className={styles.error}>{errors.password.message}</p>
        )}

        <button>ورود</button>
      </form>

      <Link to="/register">ایجاد حساب کاربری!</Link>
    </div>
  );
};

export default Login;
