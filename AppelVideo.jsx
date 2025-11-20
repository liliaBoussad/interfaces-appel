import { useEffect, useRef, useState } from "react";
import { FaVolumeUp, FaVolumeMute, FaVideo, FaVideoSlash, FaMicrophone, FaMicrophoneSlash, FaTimes, FaUserPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import avatar from "../../assets/avatar.png";

function AppelVideo() {
    const navigate = useNavigate();
    const localVideoRef = useRef(null);//permet de stocker une réference a la video pour afficher la cam

    // États
    const [cameraOn, setCameraOn] = useState(true);
    const [micOn, setMicOn] = useState(true);
    const [volumeOn, setVolumeOn] = useState(true);
    const [stream, setStream] = useState(null);//stream contient le flux video/audio obtenu depuis la cam

    // Démarrer caméra + micro
    useEffect(() => {
        async function startCamera() {
            try {
                const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true, });
                //navigator....... demande l'acces a la cam et au micro 
                if (localVideoRef.current) {
                    localVideoRef.current.srcObject = mediaStream;
                }//Si succès → srcObject de la vidéo locale reçoit le flux.
                setStream(mediaStream);//sauvegarde du flux pour le toggle.

            } catch (error) {
                console.error("⚠ Erreur accès caméra :", error);
            }
        }

        startCamera();

        return () => {
            if (stream) stream.getTracks().forEach(track => track.stop());
        };
    }, []);

    // Toggle Camera
    const toggleCamera = () => {
        if (!stream) return;
        stream.getVideoTracks()[0].enabled = !cameraOn;//controle si la cam est On
        setCameraOn(!cameraOn);
    };

    // Toggle Micro
    const toggleMic = () => {
        if (!stream) return;
        stream.getAudioTracks()[0].enabled = !micOn;//controle le micro
        setMicOn(!micOn);
    };

    // Toggle Volume (affichage uniquement)
    const toggleVolume = () => setVolumeOn(!volumeOn);

    const handleRefuser = () => navigate("/appelTermine");


    return (
        <div className="w-screen h-screen bg-[#FFD2B5] flex flex-col items-center justify-center text-white overflow-hidden relative">

            {/* Nom de contact */}
            <h1 className="text-2xl font-semibold mb-10 tracking-wide text-black">
                Iradh Khennach
            </h1>

            {/* Avatar */}
            <img
                src={avatar}
                alt="avatar"
                className="w-32 h-32 rounded-full border-4 border-white mb-6 shadow-lg object-cover"
            />

            <p className="text-lg mb-8 text-black">Appel vidéo en cours...</p>

            {/* --- BOUTONS --- */}
            <div className="flex items-center justify-center gap-6 w-full max-w-lg absolute bottom-4">

                <div className="flex gap-4">

                    {/* Ajouter membre */}
                    <button className="bg-[#FFB999] hover:bg-[#FF926B] p-4 rounded-full shadow-md transition">
                        <FaUserPlus size={22} className="text-white" />
                    </button>

                    {/* Volume */}
                    <button
                        onClick={toggleVolume}
                        className="bg-[#FFB999] hover:bg-[#FF926B] p-4 rounded-full shadow-md transition"
                    >
                        {volumeOn ? (
                            <FaVolumeUp size={22} className="text-white" />
                        ) : (
                            <FaVolumeMute size={22} className="text-white" />
                        )}
                    </button>

                    {/* Caméra */}
                    <button
                        onClick={toggleCamera}
                        className="bg-[#FFB999] hover:bg-[#FF926B] p-4 rounded-full shadow-md transition"
                    >
                        {cameraOn ? (
                            <FaVideo size={22} className="text-white" />
                        ) : (
                            <FaVideoSlash size={22} className="text-white" />
                        )}
                    </button>

                    {/* Micro */}
                    <button
                        onClick={toggleMic}
                        className="bg-[#FFB999] hover:bg-[#FF926B] p-4 rounded-full shadow-md transition"
                    >
                        {micOn ? (
                            <FaMicrophone size={22} className="text-white" />
                        ) : (
                            <FaMicrophoneSlash size={22} className="text-white" />
                        )}
                    </button>
                </div>

                {/* Bouton raccrocher */}
                <button
                    onClick={handleRefuser}
                    className="bg-red-500 hover:bg-red-600 p-4 rounded-full shadow-md transition absolute right-0 flex items-center justify-center"
                >
                    <FaTimes size={22} className="text-white" />
                </button>
            </div>

            {/*VIDÉO LOCALE*/}
            <div className="absolute bottom-4 right-4 w-64 h-40 rounded-2xl border-2 border-white shadow-lg overflow-hidden bg-gray-300">
                <video
                    ref={localVideoRef}
                    autoPlay//joue la video automatiquement
                    muted//micro local est muet pour éviter l’écho
                    className="w-full h-full object-cover"
                />
            </div>

        </div>
    );
}

export default AppelVideo;
