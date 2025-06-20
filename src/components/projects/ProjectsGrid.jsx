import { useContext } from "react";
import Image1 from "../../images/img1-2.png";
import Image2 from "../../images/mockup.png";
import Image3 from "../../images/alurabanks.png";
import Image4 from "../../images/ct-header.png";
import Image5 from "../../images/cover2.png";
import Image6 from "../../images/covermodelo2.png";
import StyleGuide from "../../images/cover-sg.jpg";
import Image7 from "../../images/coverpoc.png"
import calender from "../../images/cover-calender.png"
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { ProjectsContext } from "../../context/ProjectsContext";

const ProjectsGrid = () => {
  const {} = useContext(ProjectsContext);

  return (
    <section className="py-5 sm:py-10 mt-5 sm:mt-10">
      <div className="text-center">
        <p
          className="font-general-medium sm:text-4xl mb-1 text-ternary-dark dark:text-ternary-light
				"
        >
          Projetos
        </p>
      </div>

      <div className="mt-10 sm:mt-16"></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-6 sm:gap-10">
         <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, delay: 1 }}
          transition={{
            ease: "easeInOut",
            duration: 0.7,
            delay: 0.15,
          }}
        >
          <Link to="/projects/calender" aria-label="Case Modelo">
            <div className="rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark">
              <div>
                <img
                  src={calender}
                  height={260}
                  width={420}
                  className="rounded-t-xl border-none"
                  loading="lazy"
                />
              </div>
              <div className="text-center px-4 py-6">
                <p className="font-general-medium text-base md:text-base sm:text-base text-ternary-dark dark:text-ternary-light2 mb-2">
                  Gestão de Demandas por Prazo
                </p>
                <span className="text-lg text-ternary-dark dark:text-ternary-light2">
                  UX/UI, Pesquisa, Prototipação
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
       
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, delay: 1 }}
          transition={{
            ease: "easeInOut",
            duration: 0.7,
            delay: 0.15,
          }}
        >
          <Link to="/projects/case-modelo" aria-label="Case Modelo">
            <div className="rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark">
              <div>
                <img
                  src={Image6}
                  height={260}
                  width={420}
                  className="rounded-t-xl border-none"
                  loading="lazy"
                />
              </div>
              <div className="text-center px-4 py-6">
                <p className="font-general-medium text-base md:text-base sm:text-base text-ternary-dark dark:text-ternary-light2 mb-2">
                  Melhoria de UI/UX para o Painel de OKR's na Modelo Tecnologia
                </p>
                <span className="text-lg text-ternary-dark dark:text-ternary-light2">
                  UX/UI, Pesquisa, Prototipação
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, delay: 1 }}
          transition={{
            ease: "easeInOut",
            duration: 0.7,
            delay: 0.15,
          }}
        >
          <Link to="projects/painel-de-monitoramento" aria-label="Painel de Monitoramento">
            <div className="rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark">
              <div>
                <img
                  src={Image7}
                  height={260}
                  width={420}
                  className="rounded-t-xl border-none"
                  loading="lazy"
                />
              </div>
              <div className="text-center px-4 py-6">
                <p className="font-general-medium text-base md:text-base sm:text-base text-ternary-dark dark:text-ternary-light2 mb-2">
                Prova de Conceito (POC) de um dashboard interativo para um Ministério do Governo Federal
                </p>
                <span className="text-lg text-ternary-dark dark:text-ternary-light2">
                  UX/UI, Pesquisa, Prototipação
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, delay: 1 }}
          transition={{
            ease: "easeInOut",
            duration: 0.7,
            delay: 0.15,
          }}
        >
          <Link to="/projects/trevo-digital" aria-label="Single Project">
            <div className="rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark">
              <div>
                <img
                  src={Image5}
                  height={260}
                  width={420}
                  className="rounded-t-xl border-none"
                  loading="lazy"
                />
              </div>
              <div className="text-center px-4 py-6">
                <p className="font-general-medium text-base md:text-base sm:text-base text-ternary-dark dark:text-ternary-light2 mb-2">
                  Design de Dashboard Escalável e Intuitivo para Trevo Digital
                </p>
                <span className="text-lg text-ternary-dark dark:text-ternary-light2">
                  Dashboard e Prototipação
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, delay: 1 }}
          transition={{
            ease: "easeInOut",
            duration: 0.7,
            delay: 0.15,
          }}
        >
          <Link to="/projects/cryptotracker" aria-label="Single Project">
            <div className="rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark">
              <div>
                <img
                  src={Image4}
                  height={260}
                  width={420}
                  className="rounded-t-xl border-none"
                  loading="lazy"
                />
              </div>
              <div className="text-center px-4 py-6">
                <p className="font-general-medium text-base md:text-base sm:text-base text-ternary-dark dark:text-ternary-light2 mb-2">
                  Estudo de UX/UI para aplicativo de traders em criptoativos
                </p>
                <span className="text-lg text-ternary-dark dark:text-ternary-light2">
                  Pesquisa e Prototipação
                </span>
              </div>
            </div>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, delay: 1 }}
          transition={{
            ease: "easeInOut",
            duration: 0.7,
            delay: 0.15,
          }}
        >
          <Link to="/projects/seed-gov-mg" aria-label="Single Project">
            <div className="rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark">
              <div>
                <img
                  src={Image1}
                  height={260}
                  width={420}
                  className="rounded-t-xl border-none"
                  loading="lazy"
                />
              </div>
              <div className="text-center px-4 py-6">
                <p className="font-general-medium text-base md:text-base sm:text-base text-ternary-dark dark:text-ternary-light2 mb-2">
                  Identificação de Padrões Criminais com IA em BOs para Governo
                  de Minas Gerais
                </p>
                <span className="text-lg text-ternary-dark dark:text-ternary-light2">
                  Pesquisa e Prototipação
                </span>
              </div>
            </div>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, delay: 1 }}
          transition={{
            ease: "easeInOut",
            duration: 0.7,
            delay: 0.15,
          }}
        >
          <Link to="/projects/igc-ufmg" aria-label="Single Project">
            <div className="rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark">
              <div>
                <img
                  src={Image2}
                  height={260}
                  width={420}
                  className="rounded-t-xl border-none"
                  loading="lazy"
                />
              </div>
              <div className="text-center px-4 py-6">
                <p className="font-general-medium text-base md:text-base sm:text-base text-ternary-dark dark:text-ternary-light2 mb-2">
                  Reestruturação do site para o Instituto de Geociências da UFMG
                </p>
                <span className="text-lg text-ternary-dark dark:text-ternary-light2">
                  Pesquisa e Prototipação
                </span>
              </div>
            </div>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, delay: 1 }}
          transition={{
            ease: "easeInOut",
            duration: 0.7,
            delay: 0.15,
          }}
        >
          <Link to="/projects/challenge-alura" aria-label="Single Project">
            <div className="rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark">
              <div>
                <img
                  src={Image3}
                  height={260}
                  width={420}
                  className="rounded-t-xl border-none"
                  loading="lazy"
                />
              </div>
              <div className="text-center px-4 py-6">
                <p className="font-general-medium text-base md:text-base sm:text-base text-ternary-dark dark:text-ternary-light2 mb-2">
                  Projeto de um App para o Challenge UX/UI da Alura
                </p>
                <span className="text-lg text-ternary-dark dark:text-ternary-light2">
                  Ensino, Pesquisa e Prototipação
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>

      <div className="hidden grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-6 sm:gap-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, delay: 1 }}
          transition={{
            ease: "easeInOut",
            duration: 0.7,
            delay: 0.15,
          }}
        >
          <Link to="/projects/seed-gov-mg" aria-label="Single Project">
            <div className="rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark">
              <div>
                <img
                  src={StyleGuide}
                  height={260}
                  width={400}
                  className="rounded-t-xl border-none"
                />
              </div>
              <div className="text-center px-4 py-6">
                <p className="font-general-medium text-base md:text-base sm:text-base text-ternary-dark dark:text-ternary-light2 mb-2">
                  Identificação de Padrões Criminais com IA em BOs para Governo
                  de Minas Gerais
                </p>
                <span className="text-lg text-ternary-dark dark:text-ternary-light2">
                  Pesquisa e Prototipação
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsGrid;
