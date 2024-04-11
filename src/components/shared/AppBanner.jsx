import useThemeSwitcher from "../../hooks/useThemeSwitcher";
import { FiArrowDownCircle } from "react-icons/fi";
import developerLight from "../../images/me22.webp";
import developerDark from "../../images/me22.webp";
import figma from "../../images/figma.png";
import notion from "../../images/notion.png";
import powerbi from "../../images/powerbi.png";
import webflow from "../../images/webflow.png";
import css from "../../images/css.png";
import html from "../../images/html.png";
import figjam from "../../images/figjam1.png";
import dove from "../../images/dove.png";
import hotjar from "../../images/hj.png";
import js from "../../images/js.png";
import miro from "../../images/mirologo.jpg";
import cu from "../../images/cu.png";
import { motion } from "framer-motion";

const AppBanner = () => {
  const [activeTheme] = useThemeSwitcher();

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ ease: "easeInOut", duration: 0.9, delay: 0.2 }}
      className="flex flex-col sm:justify-between items-center sm:flex-row mt-2"
    >
      <div className="w-full md:w-2/3 text-left">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            ease: "easeInOut",
            duration: 0.9,
            delay: 0.1,
          }}
          className="font-general-semibold text-2xl lg:text-3xl xl:text-4xl text-center sm:text-left text-ternary-dark dark:text-primary-light uppercase"
        >
          Oi, eu sou a Laís
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            ease: "easeInOut",
            duration: 0.9,
            delay: 0.2,
          }}
          className="font-general-medium mt-4 text-lg md:text-xl lg:text-2xl xl:text-3xl text-center sm:text-left leading-normal text-gray-500 dark:text-gray-200"
        >
          UX/UI e Web Designer
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            ease: "easeInOut",
            duration: 0.9,
            delay: 0.2,
          }}
          className="font-general-medium mt-2 text-xl md:text-xl lg:text-xl xl:text-xl text-center sm:text-left leading-normal text-gray-500 dark:text-gray-200"
        >
          com 5 anos de experiência
        </motion.p>
        <div className="flex flex-row sm:flex-col">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              ease: "easeInOut",
              duration: 0.9,
              delay: 0.3,
            }}
            className="flex justify-center sm:block"
          >
            <a
              download="curriculo-lais-sousa-ux-product-designer.docx"
              href="/files/curriculo-lais-sousa-ux-product-designer.docx"
              className="font-general-medium flex justify-center items-center w-36 sm:w-48 mt-12 mb-6 mr-2 sm:mr-2 sm:mb-6 text-lg border border-indigo-200 dark:border-ternary-dark py-2 shadow-lg rounded-lg bg-button focus:ring-1 focus:ring-indigo-900 hover:bg-indigo-500 text-gray-500 hover:text-white duration-500"
              aria-label="Download Resume"
            >
              <FiArrowDownCircle className="h-5 w-5 sm:w-6 sm:h-6 duration-100"></FiArrowDownCircle>
              <span className="text-sm sm:text-lg font-general-medium duration-100 ">
                Download CV
              </span>
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              ease: "easeInOut",
              duration: 0.9,
              delay: 0.3,
            }}
            className="flex justify-center sm:block"
          >
            <a
              download="cv-lais-sousa-ux.pdf"
              href="/files/Carta_de_recomendacao_-_Lais_Cavalcante.pdf"
              className="font-general-medium flex justify-center items-center px-4 mt-12 mb-6 sm:mb-6 text-lg border border-indigo-200 dark:border-ternary-dark py-2 sm:py-2 shadow-lg rounded-lg btn-yellow focus:ring-1 focus:ring-indigo-900 hover:bg-indigo-500 text-gray-500 hover:text-white duration-500"
              aria-label="Carta de Recomendação"
            >
              <FiArrowDownCircle className="mr-2 sm:mr-3 h-5 w-5 sm:w-6 duration-100"></FiArrowDownCircle>
              <span className="text-sm sm:text-lg font-general-medium duration-100 ">
                Carta de Recomendação
              </span>
            </a>
          </motion.div>
        </div>
        <div className=" w-full hidden mt-8 sm:w-full dark:bg-card-icon light:bg-card-icon rounded-lg">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              ease: "easeInOut",
              duration: 0.9,
              delay: 0.3,
            }}
            className="flex flex-row md:hidden justify-between w-full sm:hidden dark:bg-card-icon light:bg-card-icon rounded-lg"
          >
            <div className="flex flex-row md:hidden sm:hidden justify-between p-2 items-center">
              <img
                src={figma}
                width={25}
                height={32}
                alt="logo"
                className="w-2/3 rounded-lg m-1"
              ></img>
              <img
                src={notion}
                width={32}
                height={32}
                alt="logo notion"
                className="w-2/3 rounded-lg"
              ></img>
              <img
                src={powerbi}
                width={40}
                height={45}
                alt="logo powerbi"
                className="w-2/3 rounded-lg"
              ></img>
              <img
                src={figjam}
                width={60}
                height={25}
                alt="logo figjam"
                className="w-2/3 rounded-lg"
              ></img>
            </div>
            <div className="flex flex-row w-full justify-between p-2 items-center">
              <img
                src={webflow}
                width={35}
                height={25}
                alt="logo webflow"
                className="w-2/3 rounded-lg"
              ></img>

              <img
                src={cu}
                width={75}
                height={20}
                alt="logo"
                className="w-2/3 rounded-lg"
              ></img>
              <img
                src={hotjar}
                width={70}
                height={20}
                alt="logo hotjar"
                className="w-2/3 rounded-lg"
              ></img>
              <img
                src={dove}
                width={70}
                height={20}
                alt="logo dovetail"
                className="w-2/3 rounded-lg"
              ></img>
            </div>
            <div className="flex flex-row w-full justify-between p-2 items-center">
              <img
                src={css}
                width={30}
                height={40}
                alt="logo css"
                className="w-2/3 rounded-lg"
              ></img>
              <img
                src={html}
                width={30}
                height={40}
                alt="logo html"
                className="w-2/3 rounded-lg"
              ></img>
              <img
                src={js}
                width={30}
                height={30}
                alt="logo js"
                className="w-2/3 rounded-lg"
              ></img>
              <img
                src={miro}
                width={70}
                height={25}
                alt="logo miro"
                className="w-2/3 rounded-lg"
              ></img>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="w-[300px] h-[400px]">
        <motion.div
          e
          initial={{ opacity: 0, y: -180 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ease: "easeInOut", duration: 0.9, delay: 0.2 }}
          className="w-1/3 sm:w-2/3 text-right float-right sm:mt-0"
        >
          <img
            src={activeTheme === "dark" ? developerLight : developerDark}
            alt="minha foto de rosto"
            className="w-1/3 rounded-lg h-[300px]"
          />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default AppBanner;
