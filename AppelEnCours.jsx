//usestate:pour gerer les etats 
//useEffect:lancer les actions quand le composant s'affiche (demarer le chrono par exemple)
import { useState, useEffect } from "react";
import { FaTimes, FaUserPlus, FaVolumeUp, FaVolumeMute, FaVideo, FaVideoSlash, FaMicrophone, FaMicrophoneSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";//changer de page
import avatar from "../../assets/avatar.png";

function AppelEnCours() {
    const navigate = useNavigate();
    const handleRefuser = () => navigate("/appelTermine");//pour rediriger vers appel termine

    // Chronomètre
    const [seconds, setSeconds] = useState(0);//stocker le temps écoulé en sec
    useEffect(() => {
        const timer = setInterval(() => setSeconds(prev => prev + 1), 1000);
        return () => clearInterval(timer);//pour nettoie le composant est detruit 
    }, []);

    const formatTime = (time) => {//pour donner un format au temps par exp si le chrono enregistre 65 sec avec cette fonction il sera 1:05
        const minutes = Math.floor(time / 60);
        const secs = time % 60;
        return `${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;//padStart(2, "0") pour avoir toujours deux chiffres
    };

    // États des boutons qui sont a la base activé avec useState
    const [micOn, setMicOn] = useState(true);
    const [cameraOn, setCameraOn] = useState(true);
    const [volumeOn, setVolumeOn] = useState(true);
    //puis chaque etat change avec SET...lorsque  on clique sur le bouton
    return (
        <div className="w-screen h-screen bg-[#FFD2B5] flex flex-col items-center justify-center text-white overflow-hidden">

            {/* Nom */}
            <h1 className="text-2xl font-semibold mb-2 tracking-wide text-black">Iradh Khennach</h1>

            {/* Durée */}
            <p className="text-lg mb-8 text-gray-800">{formatTime(seconds)}</p>

            {/* Avatar */}
            <img
                src={avatar}
                alt="avatar"
                className="w-32 h-32 rounded-full border-4 border-white mb-6 shadow-lg object-cover"
            />

            {/* Boutons */}
            <div className="flex items-center justify-center gap-6 w-full max-w-lg relative mt-40">{/* mt:pour marge en haut*/}
                <div className="flex gap-4">{/* flex:pour groupe les 4 boutons ,gap-6:la distance entre eux*/}

                    {/* Ajouter membre */}
                    <button className="bg-[#FFB999] hover:bg-[#FF926B] p-4 rounded-full shadow-md transition">
                        <FaUserPlus size={22} className="text-white" />
                    </button>

                    {/* Volume */}
                    <button
                        onClick={() => setVolumeOn(!volumeOn)}//inverse l'etat de VolumeOn lorsqu'on clique 
                        className="bg-[#FFB999] hover:bg-[#FF926B] p-4 rounded-full shadow-md transition">
                        {volumeOn ? <FaVolumeUp size={22} className="text-white" /> : <FaVolumeMute size={22} className="text-white" />}
                        {/*si volumeOn === true : affiche FaVolumeUp :sinon affiche FaVolumeMute */}
                    </button>

                    {/* Caméra */}
                    <button
                        onClick={() => setCameraOn(!cameraOn)}
                        className="bg-[#FFB999] hover:bg-[#FF926B] p-4 rounded-full shadow-md transition"
                    >
                        {cameraOn ? <FaVideo size={22} className="text-white" /> : <FaVideoSlash size={22} className="text-white" />}
                    </button>

                    {/* Micro */}
                    <button
                        onClick={() => setMicOn(!micOn)}
                        className="bg-[#FFB999] hover:bg-[#FF926B] p-4 rounded-full shadow-md transition"
                    >
                        {micOn ? <FaMicrophone size={22} className="text-white" /> : <FaMicrophoneSlash size={22} className="text-white" />}
                    </button>
                </div>

                {/* Raccrocher */}
                <button
                    onClick={handleRefuser}
                    className="bg-red-500 hover:bg-red-600 p-4 rounded-full shadow-md transition absolute right-0 flex items-center justify-center"
                >
                    <FaTimes size={22} className="text-white" />
                </button>
            </div>
        </div>
    );
}

export default AppelEnCours;
