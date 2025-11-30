import { useState } from "react";
import LoginView from "./views/LoginView";
import SignupView from "./views/SignupView";
import SearchView from "./views/SearchView";
import ResultsView from "./views/ResultsView";
import ConfirmationView from "./views/ConfirmationView";
import MiniChat from "./components/MiniChat";
import { THEME } from "./constants/theme";

export default function App() {
  const [currentView, setCurrentView] = useState("login");

  const [showChat, setShowChat] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);

  const renderView = () => {
    switch (currentView) {
      case "login":
        return <LoginView onNavigate={setCurrentView} />;
      case "signup":
        return <SignupView onNavigate={setCurrentView} />;
      case "search":
        return <SearchView onNavigate={setCurrentView} />;
      case "results":
        return (
          <ResultsView
            onNavigate={setCurrentView}
            onSelectDriver={(driver) => {
              setSelectedDriver(driver);
              setShowChat(true);
            }}
          />
        );
      case "confirmation":
        return <ConfirmationView onNavigate={setCurrentView} />;
      default:
        return <LoginView onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className={`min-h-screen ${THEME.bg} flex justify-center font-sans`}>
      <div className="w-full max-w-md min-h-screen flex flex-col">

        <button
          onClick={() => setCurrentView("search")}
          className="fixed top-4 left-4 z-50 bg-white shadow-lg p-2 rounded-full border border-gray-200 hover:bg-gray-100 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-6 h-6 text-gray-700"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <main className="flex-grow flex flex-col items-center pb-20">
          {renderView()}
        </main>

        {showChat && (
          <MiniChat
            driver={selectedDriver}
            onClose={() => setShowChat(false)}
            onConfirm={() => {
              setShowChat(false);
              setCurrentView("confirmation");
            }}
          />
        )}

      </div>
    </div>
  );
}
