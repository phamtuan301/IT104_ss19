import  { createContext, useContext, useState } from "react";
const LanguageContext = createContext();
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("vi");
  const changeLanguage = (lang) => {
    setLanguage(lang);
  };
  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
function Greeting() {
  const { language } = useContext(LanguageContext);
  return (
    <h2>
      {language === "vi" ? "Xin chào!" : "Hello!"}
    </h2>
  );
}
function LanguageSwitcher() {
  const { changeLanguage } = useContext(LanguageContext);
  return (
    <div style={{ marginTop: "20px" }}>
      <button onClick={() => changeLanguage("vi")}>Tiếng Việt</button>
      <button onClick={() => changeLanguage("en")} style={{ marginLeft: "10px" }}>
        English
      </button>
    </div>
  );
}
export default function App() {
  return (
    <LanguageProvider>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <Greeting />
        <LanguageSwitcher />
      </div>
    </LanguageProvider>
  );
}
