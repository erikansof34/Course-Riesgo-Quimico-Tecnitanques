import '../templates/styles/EvaluacionCursoTemplate.css';
import "@fortawesome/fontawesome-free/css/all.min.css";
import { faChevronLeft, faTrophy } from "@fortawesome/free-solid-svg-icons";
import imgEvaluacion from "../assets/img/avatar_neutro.webp"
import { useMediaQuery } from "react-responsive";
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import useStore from "../store";
import { setArrayValidacionTraking, getArrayValidacionTraking, setPorcentajeTraking } from "../traking.js";
import axios from 'axios';
import React, { useEffect } from "react";

const addNumber = (number) => {
    const storedArray = getArrayValidacionTraking() || [];
    if (!storedArray.includes(number)) {
        setArrayValidacionTraking([...storedArray, number]);
    }
};

function Evaluacion() {
    const isMobile = useMediaQuery({ maxWidth: 640 });
    const navigate = useNavigate();
    const isOnDivisor = useStore((state) => state.isOnDivisor);

    const handleGoBack = () => {
        // Navegar de vuelta a la última diapositiva
        navigate('/slides', { state: { returnFromEvaluation: true } });
    };

    useEffect(() => {
        const logEmployeeData = () => {
            const params = new URLSearchParams(window.location.search);
            axios.get('../../../data_user.php', {
                params: {
                    course_code: params.get('course_code'),
                    uid: params.get('uid'),
                    mid: params.get('mid')
                }
            })
                .then((response) => {
                    const progreso = response.data?.data_course?.[0]?.react_progress_object;
                    if (progreso) {
                        setArrayValidacionTraking(JSON.parse(progreso));
                        const storedArray = getArrayValidacionTraking();
                        const porcentajeCalculado = (storedArray.length / 28) * 100;
                        setPorcentajeTraking(parseInt(porcentajeCalculado));
                    } else {
                        addNumber(1);
                        setPorcentajeTraking(0);
                    }
                })
                .catch((error) => {
                    console.error('Error al obtener los datos:', error);
                });
        };

        logEmployeeData();
    }, []); // Solo se ejecuta cuando se monta el componente

    return (
        <div
            className={`flex h-[100vh] bg-dark-color px-6 py-8 overflow-x-hidden `}
            style={{ justifyContent: isMobile ? 'start' : 'center', alignItems: isMobile ? 'start' : 'center' }}
        >
            {/* version web */}
            <div
                className="web-active absolute bottom-0 right-1/2 md:right-auto md:left-0 md:top-1/2 md:bottom-auto group md:h-fit transform -translate-y-1/2 z-10 hover:bg-gray-300/50 transition duration-300 rounded-md py-0 md:py-0 cursor-pointer"
                onClick={handleGoBack}
            >
                <FontAwesomeIcon
                    icon={faChevronLeft}
                    size="4x"
                    className={`${isOnDivisor === true ? "group-hover:text-main-color text-white" : "group-hover:text-main-color text-secondary-color"} transition-colors px-4 py-2`}
                />
            </div>
            <div className="flex md:flex-row items-center justify-center w-full max-w-6xl relative" style={{ left: isMobile ? '0' : '4rem', flexDirection: isMobile ? 'column' : 'row', top: isMobile ? '0' : '0' }}>
                {/* Columna Izquierda (Texto) */}
                <div className="md:w-1/2 w-full max-w-md mb-36 md:mb-0 text-white text-left">
                    <div className="md:mb-6 mb-3">
                        <h1 className="text-3xl md:text-4xl font-bold text-center text-white flex flex-col items-center mb-6">
                            <FontAwesomeIcon icon={faTrophy} size="2x" className="mb-3 text-white" />
                            {/* text-white va en el span: style.css tiene `h1 span { color: var(--grey) }` */}
                            <span className="text-white">¡Excelente, lo lograste!</span>
                        </h1>
                        <div className="flex flex-col gap-4 text-left">
                            <p style={{ color: '#fff', fontSize: '1.15em' }}>
                                Has finalizado este curso.
                            </p>
                            <p style={{ color: '#fff' }}>
                                Ahora dirígete al apartado de Evaluación de esta plataforma para completar el proceso.
                            </p>
                        </div>
                    </div>
                </div>
                {/* Columna Derecha (Imagen Holográfica) */}
                <div className="w-full md:w-[50%] flex justify-center items-center mt-8 md:mt-0">
                    <div className="hologram-container">
                        <div className="hologram-image">
                            <img
                                src={imgEvaluacion}
                                alt="Trabajador con Diploma"
                                className="w-full h-full"
                            />
                        </div>
                        <div className="hologram-ring"></div>
                        <div className="hologram-dots"></div>
                    </div>
                </div>
                {/* version mobile */}
                <div className="mobile-active relative bottom-[-8.75rem] left-1 cursor-pointer group z-10">
                    <div
                        className="static bottom-0 right-1/2 md:right-auto md:left-0 md:top-1/2 md:bottom-auto group md:h-fit transform -translate-y-1/2 z-10 hover:bg-gray-300/50 transition duration-300 rounded-md py-0 md:py-0 cursor-pointer"
                        onClick={handleGoBack}
                    >
                        <FontAwesomeIcon
                            icon={faChevronLeft}
                            size="4x"
                            className={`${isOnDivisor === true ? "group-hover:text-main-color text-white" : "group-hover:text-main-color text-secondary-color"} transition-colors px-4 py-2`}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Evaluacion;
