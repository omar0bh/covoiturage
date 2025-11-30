import { useRef } from "react";
import Header from "../components/Header";
import InputField from "../components/InputField";
import { THEME } from "../constants/theme";

export default function SearchView({ onNavigate }) {
  const departRef = useRef(null);
  const arriveeRef = useRef(null);
  const dateRef = useRef(null);

  const handleKeyDown = (e, nextRef) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (nextRef) {
        nextRef.current.focus();
      } else {
        onNavigate("results");
      }
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-sm px-4">
      <Header title="Recherche" />

      <div className={`${THEME.primary} w-full p-8 rounded-3xl shadow-xl flex flex-col items-center`}>
        <InputField
          ref={departRef}
          label="Depart :"
          placeholder="Ville de départ"
          onKeyDown={(e) => handleKeyDown(e, arriveeRef)}
        />
        <InputField
          ref={arriveeRef}
          label="Arrivee :"
          placeholder="Ville d'arrivée"
          onKeyDown={(e) => handleKeyDown(e, dateRef)}
        />
        <InputField
          ref={dateRef}
          label="Date :"
          type="date"
          onKeyDown={(e) => handleKeyDown(e, null)}
        />

        <button
          onClick={() => onNavigate("results")}
          className={`${THEME.accent} text-white font-bold py-2 px-8 rounded-full mt-6 hover:opacity-90 transition-transform active:scale-95 shadow-lg uppercase tracking-wide`}
        >
          Rechercher
        </button>
      </div>
    </div>
  );
}
