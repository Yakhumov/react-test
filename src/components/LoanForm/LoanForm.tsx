import { useEffect, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./LoanForm.module.scss";
import { SuccesModal } from "../SuccesModal/SuccesModal";


export const LoanForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [modalOpen,setModalOpen] = useState(false)
  const [loanAmount, setLoanAmount] = useState(200);
  const [loanTerm, setLoanTerm] = useState(10);
  const navigate = useNavigate();

  const contactData = JSON.parse(localStorage.getItem("FormData") || "{}");
const { name = "", firstName = "" } = contactData;

const handleSubmit = async () => {
  try {
    setIsLoading(true);

    await fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: `${name} ${firstName}`,
        loanAmount,
        loanTerm,
      }),
    });

    setModalOpen(true);
  } catch {
    alert("Ошибка при отправке заявки!");
  } finally {
    setIsLoading(false);
  }
};
  const handleAmount = (e: ChangeEvent<HTMLInputElement>) => {
    setLoanAmount(+e.target.value);
  };

  const handleTerm = (e: ChangeEvent<HTMLInputElement>) => {
    setLoanTerm(+e.target.value);
  };

  const handleBackAddres = () => {
    navigate("/address");
  };

  useEffect(() => {
    localStorage.setItem("loanAmount", JSON.stringify(loanAmount));
  }, [loanAmount]);

  useEffect(() => {
    localStorage.setItem("loanTerm", JSON.stringify(loanTerm));
  }, [loanTerm]);

    const handleCloseModal = () => setModalOpen(false)

  return (
    <div className={styles.form}>
      <h1>Параметры займа</h1>

      <label>
        Сумма займа: {loanAmount}$
        <input
          className={styles.slider}
          type="range"
          min={100}
          max={1000}
          step={50}
          value={loanAmount}
          onChange={handleAmount}
        />
      </label>

      <label>
        Срок займа: {loanTerm} дней
        <input
          className={styles.slider}
          type="range"
          min={5}
          max={30}
          step={1}
          value={loanTerm}
          onChange={handleTerm}
        />
      </label>

      <div className={styles.btns}>
        <button onClick={handleBackAddres} disabled={isLoading}>
          Назад
        </button>
        <button onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? "Загрузка..." : "Подать заявку"}
        </button>
      </div>
      {modalOpen && <SuccesModal onClose={handleCloseModal}/>}
    </div>
  );
};
