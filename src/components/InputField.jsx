import { forwardRef } from "react";
import { THEME } from "../constants/theme";

const InputField = forwardRef(({ label, type = "text", placeholder, ...props }, ref) => {
  return (
    <div className="mb-4 w-full">
      <label className="block text-white text-sm mb-1 ml-1">{label}</label>
      <input
        ref={ref}
        type={type}
        placeholder={placeholder}
        className={`w-full p-3 rounded-full ${THEME.inputBg} focus:outline-none focus:ring-2 focus:ring-orange-300 transition-all`}
        {...props}
      />
    </div>
  );
});

export default InputField;
