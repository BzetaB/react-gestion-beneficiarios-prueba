import type React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BeneficiariesPage } from "../pages/BeneficiariesPage";

export const AppRouter: React.FC = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<BeneficiariesPage />} />
            </Routes>
        </BrowserRouter>
    )
}