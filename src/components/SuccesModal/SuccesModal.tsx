// import { useNavigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import styles from "./SuccesModal.module.scss";

type Props = {
  onClose: () => void;
};

export const SuccesModal = ({ onClose }: Props) => {
  const navigate = useNavigate()
  const contactData = localStorage.getItem("FormData");
  const { name, firstName } = contactData ? JSON.parse(contactData) : {};
  const loanAmount = localStorage.getItem("loanAmount");
  const loanTerm = localStorage.getItem("loanTerm");

  
  const handleClose = () => {
    localStorage.removeItem("FormData");
    localStorage.removeItem("AddressData");
    localStorage.removeItem("loanAmount");
    localStorage.removeItem("loanTerm");
    onClose();
    navigate("/")

  };

  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  return (
    <div className={styles.modal} onClick={handleClose}>
      <div className={styles.modal_content} onClick={handleContentClick}>
        <h3>
          Поздравляем, {name} {firstName}!
        </h3>
        <p className={styles.text}>
          Вам одобрена сумма {loanAmount}$ на {loanTerm} дней.
        </p>
        <button onClick={handleClose} className={styles.closeBtn}>
          X
        </button>
      </div>
    </div>
  );
};
