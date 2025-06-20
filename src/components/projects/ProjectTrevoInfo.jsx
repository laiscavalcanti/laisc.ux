import video from "../../images/case-trevo.mp4";

import { motion } from "framer-motion";

const ProjectTrevoInfo = () => {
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
              Deskresearch, produto, prototipação, UI, Dashboard
            </p>
          
          </div>
          <div className="mb-7">
            <p className="font-general-regular text-2xl sm:text-base font-semibold text-ternary-dark dark:text-ternary-light mb-2">
              Tools & Technologies
            </p>
            <div className="mb-7">
              <p className="font-general-regular text-primary-dark dark:text-ternary-light">
                Figma, Notion, ChatGPT
              </p>
            </div>
            <div className=" dark:text-ternary-light py-8">
              <span className="font-medium  py-8">Figma: </span>
              <a
                className={
                  "hover:underline hover:text-indigo-500 dark:hover:text-indigo-400 cursor-pointer duration-300 ml-2"
                }
                aria-label="Project Website and Phone"
                target="_blank"
                href="https://bit.ly/case-trevo"
              >
                 https://bit.ly/case-trevo
              </a>
            </div>
          </div>
        </div>
        <div className="w-full sm:w-2/3 text-left mt-10 sm:mt-0">
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-4xl font-bold mb-7">
            Resumo do projeto
          </p>

          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            A Trevo Digital, uma empresa global com forte posicionamento no
            setor digital, contratou-me para desenvolver o design de um
            Dashboard para um de seus novos clientes. O objetivo principal era
            criar uma interface que fosse escalável, com foco em SEO, fluidez e
            reutilização de componentes.
          </p>
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
            Análise e Planejamento:
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Compreendi as necessidades do cliente e identifiquei os principais
            requisitos e diferenciais solicitados. <br></br><b>Definição da Persona:</b> Criei a
            persona Amanda, uma Gerente de Produto, para guiar as decisões de
            design focando em suas necessidades e frustrações.
          </p>
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
            Desenvolvimento do Design System:
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            <b>Fontes e Cores:</b> Escolhi tipografias e uma paleta de cores que
            refletissem a identidade da Trevo Digital.
            <br></br>
            <b>Componentes Reutilizáveis:</b> Criei componentes que poderiam ser utilizados
            em vários projetos, garantindo consistência e eficiência no
            desenvolvimento.
          </p>
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
            Prototipagem:
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            <b>Versão Desktop:</b> Revisei e melhorei o wireframe inicial,
            garantindo uma interface intuitiva e eficiente.{" "}
            <br></br>
            <b>Versão Mobile:</b> Desenvolvi o wireframe da versão mobile
            adaptando a estrutura do desktop para uma experiência otimizada em
            dispositivos móveis.
          </p>
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
            Documentação:
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Registrei todo o processo de pesquisa numa página no{" "}
            <em>
              <b>
                {" "}
                <a
                  target="_blank"
                  href="https://rune-raptor-9c5.notion.site/Case-Trevo-Digital-6534f7ed68504c55a8ccf83951308ab1"
                  className={
                    "hover:underline hover:text-indigo-500 dark:text-indigo-500 dark:hover:text-indigo-400 cursor-pointer duration-300"
                  }
                >
                  notion
                </a>
              </b>
            </em>
            . Detalhei as hipóteses e decisões de design, justificando as
            escolhas feitas ao longo do projeto.
          </p>
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
            Entrega:
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Gravei um vídeo de até 5 minutos explicando o desafio, as
            tecnologias usadas e destacando os pontos obrigatórios e
            diferenciais. Enviei o projeto para correção, garantindo
            que todas as etapas solicitadas foram cumpridas.
          </p>
          <video src={video} width="750" height="500" className="my-8" controls></video>
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mt-8 mb-7">
            Resultado:
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            O projeto resultou em um Dashboard intuitivo, eficiente e escalável,
            atendendo às necessidades da Trevo Digital e de seus clientes.
            Através de um design focado na experiência do usuário e em práticas
            de SEO, consegui criar uma solução que se destaca pela fluidez e
            reutilização de componentes.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectTrevoInfo;
