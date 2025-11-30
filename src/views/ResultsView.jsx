import Header from "../components/Header";
import { THEME } from "../constants/theme";
import { MOCK_RIDES } from "../constants/mockRides";
import { User, Car, Coins } from "lucide-react";

export default function ResultsView({ onNavigate, onSelectDriver }) {

  return (
    <div className="flex flex-col items-center w-full max-w-sm px-4 h-full">
      <Header title="Résultats" />

      <div className={`${THEME.primary} w-full p-6 rounded-3xl shadow-xl flex flex-col items-center mb-8`}>
        <h2 className="text-white text-xl font-bold self-start mb-4 ml-2">List :</h2>

        <div className="flex flex-col gap-4 w-full">
          {MOCK_RIDES.map((ride) => (
            <div
              key={ride.id}
              className={`
                ${THEME.bg} 
                p-4 rounded-3xl flex items-center shadow-md transition relative
              `}
            >
              <div className="w-12 h-12 rounded-full border-2 border-blue-500 flex items-center justify-center bg-white mr-4">
                <User className="text-blue-500" size={24} />
              </div>

              <div className="flex flex-col text-xs font-semibold text-gray-700 space-y-1 flex-grow">
                <div className="flex items-center gap-1">
                  <span className="font-bold">Nom:</span> {ride.name}
                </div>
                <div className="flex items-center gap-1">
                  <Car size={12} /> {ride.car}
                </div>
                <div className="flex items-center gap-1">
                  <Coins size={12} /> {ride.price}
                </div>
              </div>

              <button
                onClick={() => onSelectDriver(ride)}
                className="bg-teal-600 text-white px-3 py-1 rounded-lg text-xs font-bold shadow-sm hover:bg-teal-700 transition"
              >
                Choisir
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={() => onNavigate("search")}
          className="text-white text-sm mt-4 underline opacity-80"
        >
          Retour
        </button>
      </div>
    </div>
  );
}
