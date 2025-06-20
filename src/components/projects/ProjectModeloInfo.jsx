import video from "../../images/case-trevo.mp4";

import { motion } from "framer-motion";

const ProjectModeloInfo = () => {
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
                  <span className="ml-2 py-8 ">Startup</span>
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
              Deskresearch, produto, prototipação, UI, Dashboard, OKR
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
                href="https://bit.ly/4kXD6Gm"
              >
               👉 https://bit.ly/casemodelo
              </a>
            </div>
          </div>
        </div>
        <div className="w-full sm:w-2/3 text-left mt-10 sm:mt-0">
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-4xl font-bold mb-7">
            Resumo do projeto
          </p>

          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Neste projeto, fui responsável pela análise crítica e melhorias de
            usabilidade e design para o Painel de OKR's da Facilit Tecnologia.
            Realizei uma pesquisa de Discovery para entender as necessidades dos
            usuários e identifiquei áreas chave para otimização. Propus uma
            série de melhorias visuais e funcionais, incluindo a implementação
            de edição inline, criação rápida de indicadores e objetivos,
            visualização clara do ciclo trimestral, e agrupamento de dados por
            departamento. Utilizei a ferramenta do Figma para desenvolver
            protótipos de alta fidelidade, resultando em uma interface mais
            intuitiva e eficiente para os usuários. Além do Notion para publicar
            minha documentação
            <br></br>
            <br></br>
            Acesse a documentação do projeto:
            
            <br></br>
            <br></br>
            <a
              target="_blank"
              href="https://sedate-narwhal-ad8.notion.site/Case-Modelo-f80033d6412442f792005eb54230b6b6"
              className={
                "hover:underline hover:text-indigo-500 dark:text-indigo-500 dark:hover:text-indigo-400 cursor-pointer duration-300"
              }
            >
              👉 Case Modelo
            </a>
          </p>
          
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectModeloInfo;
