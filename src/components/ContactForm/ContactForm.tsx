import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormInputSchema } from "../../shared/types/types";
import type { FormData } from "../../shared/types/types";
import styles from "./ContactForm.module.scss";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export const ContactForm = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(FormInputSchema),
    defaultValues: {
      phone: "",
      name: "",
      firstName: "",
      gender: "" as "Мужской " | "Женский",
    },
  });

  useEffect(() => {
    const contactData = localStorage.getItem("FormData");
    if (contactData) {
      reset(JSON.parse(contactData));
    }
  }, [reset]);

  const handleSubmitForm = (data: FormData) => {
    localStorage.setItem("FormData", JSON.stringify(data));
    navigate("/address");
  };

  return (
    <form
      className={styles.form_input}
      onSubmit={handleSubmit(handleSubmitForm)}
    >
      <h2>Контактные данные</h2>

      <label className={styles.label} htmlFor="phone">
        Телефон
      </label>
      <input
        {...register("phone")}
        id="phone"
        type="text"
        placeholder="XXX XXX XXX"
        className={styles.input}
      />
      {errors.phone && <p className={styles.errors}>{errors.phone.message}</p>}

      <label className={styles.label} htmlFor="name">
        Имя
      </label>
      <input
        {...register("name")}
        id="text"
        type="text"
        placeholder="Введите имя"
        className={styles.input}
      />
      {errors.name && <p className={styles.errors}>{errors.name.message}</p>}

      <label className={styles.label} htmlFor="surname">
        Фамилия
      </label>
      <input
        {...register("firstName")}
        id="text"
        type="text"
        placeholder="Введите фамилию"
        className={styles.input}
      />
      {errors.firstName && (
        <p className={styles.errors}>{errors.firstName.message}</p>
      )}

      <label htmlFor="gender">Пол</label>
      <select {...register("gender")} id="gender">
        <option value="">Выберите</option>
        <option value="Мужской">Мужской</option>
        <option value="Женский">Женский</option>
      </select>
      {errors.gender && (
        <span className={styles.errors}>{errors.gender.message}</span>
      )}

      <button type="submit" className={styles.submit}>
        Далее
      </button>
    </form>
  );
};
