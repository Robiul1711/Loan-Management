import { EmailContext } from "@/context";
import { useState, useEffect } from "react";

const EmailProvider = ({ children }) => {
  // Retrieve initial email and parse it
  const [isincomeSource, setIsIncomeSource] = useState("");
  const [email, setEmailState] = useState(() => {
    const storedEmail = localStorage.getItem("email");
    return storedEmail ? parseInt(storedEmail) || storedEmail : "";
  });

  const [resetToken, setResetToken] = useState("");
  const [otpValue, setOtpValue] = useState("");

  // Update email and localStorage together
  const setEmail = (value) => {
    const emailValue = typeof value === "string" ? value : String(value);
    setEmailState(emailValue);
    localStorage.setItem("email", emailValue);
  };

  // Sync email when localStorage changes

  return (
    <EmailContext.Provider
      value={{
        email,
        setEmail,
        resetToken,
        setResetToken,
        otpValue,
        setOtpValue,
        isincomeSource,
        setIsIncomeSource
      }}
    >
      {children}
    </EmailContext.Provider>
  );
};

export default EmailProvider;