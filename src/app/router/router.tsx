import { Navigate, Route, Routes } from "react-router-dom";
import { ContactPage } from "../../pages/ContactPage/ContactPage";
import { AddressPage } from "../../pages/AddressPage/AddressPage";
import { LoanPage } from "../../pages/LoanPage/LoanPage";


export const AppRouter = () => {
  return (
    <Routes>
         <Route path="/" element={<Navigate to="/contact" replace />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/address" element={<AddressPage />} />
      <Route path="/loan"  element={<LoanPage/>}/> 
    </Routes>
  );
};
