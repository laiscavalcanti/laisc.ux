import { motion } from "framer-motion";

const ProjectPOCInfo = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, delay: 1 }}
      transition={{
        ease: "easeInOut",
        duration: 0.6,
        delay: 0.15,
      }}
      className=" mx-auto  sm:mt-10"
    >
      <div className="block sm:flex gap-0 sm:gap-10 mt-14">
        <div className="sm:w-1/4 w-1/4 sm:h-full h-full rounded-md sm:px-2 px-8 pt-8 text-left dark:bg-card-secondary-dark sm:bg-card-secondary-dark">
          {/* Single project client details */}
          <div className="mb-7  py-8">
            <p className="font-general-regular mp-8 mb-4 sm:text-base text-2xl font-semibold text-secondary-dark dark:text-ternary-light  mt-4">
              Sobre o público
            </p>
            <ul className="leading-loose">
              <li className="font-general-regular py-8 text-ternary-dark dark:text-ternary-light">
                <div className="">
                  <span className="font-bold py-8 ">Cliente:</span>
                  <span className="ml-2 py-8 ">Ministério Federal</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Single project objectives */}
          <div className="mb-7">
            <p className="font-general-regular text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
              Responsabilidades
            </p>
            <p className="font-general-regular text-primary-dark dark:text-ternary-light">
              Research, produto, prototipação, UI, Dashboard, OKR
            </p>
          </div>
          <div className="mb-7">
            <p className="font-general-regular text-2xl sm:text-base font-semibold text-ternary-dark dark:text-ternary-light mb-2">
              Tools & Technologies
            </p>
            <div className="mb-7">
              <p className="font-general-regular text-primary-dark dark:text-ternary-light">
                Figma, Notion, Figjam
              </p>
            </div>
            <div className=" dark:text-ternary-light py-8">
              <span className="font-medium  py-8">Notion: </span>
              <a
                className={
                  "hover:underline hover:text-indigo-500 dark:hover:text-indigo-400 cursor-pointer duration-300 ml-2"
                }
                aria-label="Project Website and Phone"
                target="_blank"
                href="https://encurtador.com.br/VgD6K"
              >
                👉 https://encurtador.com.br/VgD6K
              </a>
            </div>
          </div>
        </div>
        <div className="w-full sm:w-2/3 text-left mt-10 sm:mt-0">
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-4xl font-bold mb-7">
            Resumo do projeto
          </p>

          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Desenvolvi uma Prova de Conceito (POC) de um dashboard interativo
            para um Ministério do Governo Federal, com o objetivo de facilitar o
            acompanhamento de encaminhamentos parlamentares. O painel consolida
            dados críticos, apresenta gráficos de status, rankings e um mapa do
            Brasil com a distribuição por estado. Além disso, permite a
            navegação entre filtros como Solicitante, Partido, Estado e Área,
            apoiando a análise estratégica e tomada de decisão. Minha atuação
            envolveu desde a organização das informações por níveis (objetivo,
            assunto e encaminhamentos) até o desenho da experiência visual e
            adaptação à identidade do órgão. O projeto foi aprovado e
            encaminhado para implementação.
            <br></br>
            <br></br>
            Acesse a documentação do projeto:
            <br></br>
            <br></br>
            <a
              target="_blank"
              href="https://encurtador.com.br/VgD6K"
              className={
                "hover:underline hover:text-indigo-500 dark:text-indigo-500 dark:hover:text-indigo-400 cursor-pointer duration-300"
              }
            >
              👉 Painel de Monitoramento - MPOR
            </a>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectPOCInfo;
