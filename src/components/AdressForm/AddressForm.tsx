import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AddressShema, type AddressData } from "../../shared/types/types";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import styles from "./AdressForm.module.scss";
import type  { QueryType } from "../../shared/types/types";

export const AddressForm = () => {
  const [categories, setCategories] = useState<QueryType[]>([]);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AddressData>({
    resolver: zodResolver(AddressShema),
    defaultValues: {
      address: "",
      workplace: "",
    },
  });

  useEffect(() => {
    const fetchCat = async () => {
      const response = await fetch("https://dummyjson.com/products/categories");
      const data = await response.json();
      setCategories(data);
    };
    fetchCat();
  }, []);

  useEffect(() => {
    const addressWork = localStorage.getItem("AddressData");
    if (addressWork) {
      reset(localStorage.JSON.parse(addressWork));
    }
  }, [reset]);

  const handleNextForm = () => {
    navigate("/loan");
  };

  const handleBack = () => {
    navigate("/contact");
  };

  return (
    <form onSubmit={handleSubmit(handleNextForm)} className={styles.form_input}>
      <h2>Адресс и место работы</h2>
      <input
        type="text"
        placeholder=" Введите адрес"
        {...register("address")}
      />
      {errors.address && (
        <p className={styles.errors}>{errors.address.message}</p>
      )}

      <select {...register("workplace")}>
        <option value="">Выберите место работы</option>
        {categories.map((category) => (
          <option key={category.name} value={category.name}>
            {category.name}
          </option>
        ))}
      </select>
      {errors.workplace && (
        <p className={styles.errors}>{errors.workplace.message}</p>
      )}

      <div className={styles.btns}>
        <button type="button" onClick={handleBack}>
          Назад
        </button>
        <button type="submit">Далее</button>
      </div>
    </form>
  );
};
