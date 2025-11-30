import { useState } from "react";
import { Star, CheckCircle } from "lucide-react";


export default function ConfirmationView({ onNavigate }) {
    const [rating, setRating] = useState(0);
    const [hoveredRating, setHoveredRating] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = () => {
        setSubmitted(true);
        // In a real app, you would send the rating to the backend here
        setTimeout(() => {
            onNavigate("search");
        }, 2000);
    };

    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
            <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-xl w-full max-w-sm text-center border border-teal-100">

                {!submitted ? (
                    <>
                        <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6 text-teal-600 animate-in zoom-in duration-500">
                            <CheckCircle size={40} />
                        </div>

                        <h2 className="text-2xl font-bold text-teal-900 mb-2">Trajet Confirmé !</h2>
                        <p className="text-gray-600 mb-8">
                            Votre demande a été acceptée. Comment évaluez-vous votre expérience de réservation ?
                        </p>

                        <div className="flex justify-center gap-2 mb-8">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    onMouseEnter={() => setHoveredRating(star)}
                                    onMouseLeave={() => setHoveredRating(0)}
                                    onClick={() => setRating(star)}
                                    className="transition-transform hover:scale-110 focus:outline-none"
                                >
                                    <Star
                                        size={32}
                                        className={`${star <= (hoveredRating || rating)
                                            ? "fill-yellow-400 text-yellow-400"
                                            : "text-gray-300"
                                            } transition-colors duration-200`}
                                    />
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={handleSubmit}
                            disabled={rating === 0}
                            className={`w-full py-3 rounded-xl font-bold text-white shadow-lg transition-all duration-300 ${rating > 0
                                ? "bg-teal-600 hover:bg-teal-700 hover:shadow-teal-500/30 transform hover:-translate-y-1"
                                : "bg-gray-300 cursor-not-allowed"
                                }`}
                        >
                            Envoyer l'avis
                        </button>
                    </>
                ) : (
                    <div className="py-8 animate-in zoom-in duration-300">
                        <h3 className="text-xl font-bold text-teal-800 mb-2">Merci !</h3>
                        <p className="text-gray-600">Votre avis a été enregistré.</p>
                        <p className="text-sm text-gray-400 mt-4">Redirection...</p>
                    </div>
                )}
            </div>
        </div>
    );
}
