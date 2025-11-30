import { useRef } from "react";
import Header from "../components/Header";
import InputField from "../components/InputField";
import { THEME } from "../constants/theme";

export default function SignupView({ onNavigate }) {
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmRef = useRef(null);

  const handleKeyDown = (e, nextRef) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (nextRef) {
        nextRef.current.focus();
      } else {
        onNavigate("search");
      }
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-sm px-4">
      <Header title="Inscription" />

      <div className={`${THEME.primary} w-full p-8 rounded-3xl shadow-xl flex flex-col items-center`}>
        <InputField
          ref={emailRef}
          label="Email :"
          type="email"
          placeholder="exemple@mail.com"
          onKeyDown={(e) => handleKeyDown(e, passwordRef)}
        />
        <InputField
          ref={passwordRef}
          label="Mot de passe :"
          type="password"
          placeholder="********"
          onKeyDown={(e) => handleKeyDown(e, confirmRef)}
        />
        <InputField
          ref={confirmRef}
          label="Confirmer :"
          type="password"
          placeholder="********"
          onKeyDown={(e) => handleKeyDown(e, null)}
        />

        <button
          onClick={() => onNavigate("search")}
          className={`${THEME.accent} text-white font-bold py-2 px-8 rounded-full mt-6 hover:opacity-90 transition-transform active:scale-95 shadow-lg uppercase tracking-wide`}
        >
          Connexion
        </button>

        <p
          className="text-white text-xs mt-4 cursor-pointer underline"
          onClick={() => onNavigate("login")}
        >
          Déjà un compte ?
        </p>
      </div>
    </div>
  );
}
