import  { useState, useEffect } from "react";
export default function KeyTracker() {
  const [key, setKey] = useState("");
  useEffect(() => {
    const handleKeyDown = (e) => {
      setKey(e.key);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
  return (
    <div>
      {key ? `Bạn vừa nhấn: ${key}` : ""};
    </div>
  );
}
