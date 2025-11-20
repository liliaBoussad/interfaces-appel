import { FaPhoneAlt, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import avatar from "../../assets/avatar.png";

function AppelEntrant() {
    const navigate = useNavigate();

    const handleRefuser = () => navigate("/appelTermine");
    const handleRepondre = () => navigate("/appelEnCours");

    return (
        <div className="w-screen h-screen bg-[#FFD2B5] flex flex-col items-center justify-center p-4 text-white overflow-hidden">

            {/* Nom */}
            <h1 className="text-2xl font-semibold mb-8 tracking-wide text-black">
                Iradh Khennach
            </h1>

            {/* Avatar */}
            <img
                src={avatar}
                alt="avatar"
                className="w-32 h-32 rounded-full border-4 border-white mb-6 shadow-lg object-cover"
            />

            {/* Texte */}
            <p className="text-lg mb-8 text-black">Appel entrant...</p>

            {/* Boutons */}
            <div className="flex items-center justify-center gap-16 w-full max-w-xs mt-40">

                {/* Bouton répondre */}
                <button
                    onClick={handleRepondre}
                    className="bg-green-500 hover:bg-green-600 p-4 rounded-full shadow-lg transition transform hover:scale-105"
                >
                    <FaPhoneAlt size={24} />
                </button>

                {/* Bouton rejeter */}
                <button
                    onClick={handleRefuser}
                    className="bg-red-500 hover:bg-red-600 p-4 rounded-full shadow-lg transition transform hover:scale-105"
                >
                    <FaTimes size={22} />
                </button>

            </div>

        </div>
    );
}

export default AppelEntrant;
