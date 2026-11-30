import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import "../styles/panel.css";

const initialForm = { email: "", password: "" };

export default function Login() {
  const navigate = useNavigate();
  const { setAuthUser } = useAuth();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
    setServerError("");
  };

  const validateClient = () => {
    const next = {};

    if (!form.email.trim()) {
      next.email = "ایمیل الزامی است";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "ایمیل معتبر نیست";
    }

    if (!form.password) {
      next.password = "رمز عبور الزامی است";
    } else if (form.password.length < 6) {
      next.password = "رمز عبور باید حداقل ۶ کاراکتر باشد";
    }

    return next;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setServerError("");

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    const result = await loginUser({
      email: form.email.trim(),
      password: form.password,
    });

    if (result.success) {
      setAuthUser(result.user);
      navigate("/", { replace: true });
    } else {
      if (result.fieldErrors) setErrors(result.fieldErrors);
      if (!result.fieldErrors) {
        setServerError(result.message);
      }
    }
  };

  return (
    <main className="rz-auth">
      <form className="rz-auth-card" onSubmit={onSubmit} noValidate>
        <h1>ورود به Revizone</h1>
        <p className="rz-muted">برای نوشتن نقد یا مدیریت سایت وارد شوید.</p>

        {Object.values(errors).some(Boolean) && (
          <div className="rz-alert" role="alert">
            <ul style={{ margin: 0, paddingInlineStart: 18 }}>
              {Object.entries(errors).map(([field, msg]) =>
                msg ? <li key={field}>{msg}</li> : null,
              )}
            </ul>
          </div>
        )}

        {serverError && (
          <div className="rz-alert" role="alert">
            {serverError}
          </div>
        )}

        <label className="rz-field">
          <span>ایمیل</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            dir="ltr"
            required
          />
        </label>

        <label className="rz-field">
          <span>رمز عبور</span>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            dir="ltr"
            required
          />
        </label>

        <button className="rz-btn primary block" type="submit">
          ورود
        </button>
        <p className="rz-switch">
          حساب ندارید؟ <Link to="/register">ثبت‌نام</Link>
        </p>

        {/* <details className="rz-demo">
          <summary>حساب‌های آزمایشی</summary>
          <ul dir="ltr">
            <li>admin@revizone.ir / admin123</li>
            <li>film@revizone.ir / film123</li>
            <li>series@revizone.ir / series123</li>
            <li>game@revizone.ir / game123</li>
          </ul>
        </details> */}
      </form>
    </main>
  );
}
