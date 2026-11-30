import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import "../styles/panel.css";

const initialForm = {
  display_name: "",
  email: "",
  password: "",
  confirm_password: "",
};

export default function Register() {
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
      if (name === "password") delete next.confirm_password;
      return next;
    });
  };

  const validateClient = () => {
    const next = {};

    if (!form.display_name.trim()) {
      next.display_name = "نام نمایشی الزامی است";
    } else if (form.display_name.trim().length < 3) {
      next.display_name = "نام نمایشی باید حداقل ۳ کاراکتر باشد";
    } else if (form.display_name.trim().length > 30) {
      next.display_name = "نام نمایشی نباید بیشتر از ۳۰ کاراکتر باشد";
    }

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

    if (!form.confirm_password) {
      next.confirm_password = "تکرار رمز عبور الزامی است";
    } else if (form.password !== form.confirm_password) {
      next.confirm_password = "رمز عبور و تکرار آن یکسان نیستند";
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

    const payload = {
      display_name: form.display_name,
      email: form.email,
      password: form.password,
    };

    const result = await registerUser(payload);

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
    <main className="rz-auth rz-auth-tall">
      <form className="rz-auth-card" onSubmit={onSubmit} noValidate>
        <h1>ساخت حساب کاربری</h1>
        <p className="rz-muted">به جمع نویسندگان و علاقه‌مندان Revizone بپیوندید.</p>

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
          <span>نام نمایشی</span>
          <input
            type="text"
            name="display_name"
            minLength={3}
            onChange={handleChange}
            value={form.display_name}
            autoComplete="name"
            required
          />
        </label>

        <label className="rz-field">
          <span>ایمیل</span>
          <input
            type="email"
            name="email"
            onChange={handleChange}
            value={form.email}
            autoComplete="email"
            dir="ltr"
            required
          />
        </label>

        <div className="rz-row">
          <label className="rz-field">
            <span>رمز عبور</span>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              value={form.password}
              autoComplete="new-password"
              dir="ltr"
              required
            />
          </label>
          <label className="rz-field">
            <span>تکرار رمز عبور</span>
            <input
              type="password"
              name="confirm_password"
              onChange={handleChange}
              value={form.confirm_password}
              autoComplete="new-password"
              dir="ltr"
              required
            />
          </label>
        </div>
        {/* <label className="rz-field">
          <span>می‌خواهید منتقد باشید؟</span>
          <select name="critic" defaultValue="">
            <option value="">نه، فقط کاربر عادی</option>
            <option value="film">درخواست منتقد فیلم</option>
            <option value="series">درخواست منتقد سریال</option>
            <option value="game">درخواست منتقد بازی</option>
          </select>
          <small className="rz-muted">درخواست منتقد بودن باید توسط مدیر تأیید شود.</small>
        </label> */}

        <button className="rz-btn primary block" type="submit">
          ثبت‌نام
        </button>
        <p className="rz-switch">
          قبلاً ثبت‌نام کرده‌اید؟ <Link to="/login">ورود</Link>
        </p>
      </form>
    </main>
  );
}
