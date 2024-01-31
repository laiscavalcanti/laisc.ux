import { useContext } from "react";
import SingleProjectContext from "../../context/SingleProjectContext";
import Exemple from "../../images/img2.png";
import img4 from "../../images/img4.png";
import img2 from "../../images/img1-3.jpg";
import img3 from "../../images/img1-4.png";
import gif from "../../images/gif1.gif";
import { motion } from "framer-motion";

const ProjectInfo = () => {
  const { singleProjectData } = useContext(SingleProjectContext);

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
        <div className="sm:w-1/4 sm:h-full h-full rounded-md sm:px-2 px-8 pt-8 text-left dark:bg-card-secondary-dark sm:bg-card-secondary-dark">
          {/* Single project client details */}
          <div className="mb-7  py-8">
            <p className="font-general-regular mp-8 mb-4 sm:text-base text-2xl font-semibold text-secondary-dark dark:text-ternary-light  mt-4">
              {singleProjectData.ProjectInfo.ClientHeading}
            </p>
            <ul className="leading-loose">
              {singleProjectData.ProjectInfo.CompanyInfo.map((info) => {
                return (
                  <li
                    className="font-general-regular py-8 text-ternary-dark dark:text-ternary-light"
                    key={info.id}
                  >
                    <span className="font-bold py-8 ">{info.title}: </span>
                    <a
                      className={
                        info.title === "Website" || info.title === "Phone"
                          ? "hover:underline hover:text-indigo-500 dark:hover:text-indigo-400 cursor-pointer duration-300"
                          : ""
                      }
                      aria-label="Project Website and Phone"
                    >
                      {info.details}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Single project objectives */}
          <div className="mb-7">
            <p className="font-general-regular text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
              {singleProjectData.ProjectInfo.ObjectivesHeading}
            </p>
            <p className="font-general-regular text-primary-dark dark:text-ternary-light">
              {singleProjectData.ProjectInfo.ObjectivesDetails}
            </p>
          </div>

          {/* Single project technologies */}
          <div className="mb-7">
            <p className="font-general-regular text-2xl sm:text-base font-semibold text-ternary-dark dark:text-ternary-light mb-2">
              {singleProjectData.ProjectInfo.Technologies[0].title}
            </p>
            <p className="font-general-regular text-primary-dark dark:text-ternary-light">
              {singleProjectData.ProjectInfo.Technologies[0].techs.join(", ")}
            </p>
          </div>

          {/* Single project social sharing 
          <div>
            <p className="font-general-regular text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
              {singleProjectData.ProjectInfo.SocialSharingHeading}
            </p>
            <div className="flex items-center gap-3 mt-5">
              {singleProjectData.ProjectInfo.SocialSharing.map((social) => {
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="__blank"
                    aria-label="Share Project"
                    className="bg-ternary-light dark:bg-ternary-dark-4 text-gray-500 hover:text-primary-dark dark:hover:text-primary-light p-2 rounded-lg shadow-sm duration-500"
                  >
                    <span className="text-lg lg:text-2xl">{social.icon}</span>
                  </a>
                );
              })}
            </div>
          </div>*/}
        </div>

        {/*  Single project right section */}
        <div className="w-full sm:w-2/3 text-left mt-10 sm:mt-0">
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-4xl font-bold mb-7">
            {singleProjectData.ProjectInfo.ProjectDetailsHeading}
          </p>
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7 sm:text-1xl">
            Como tudo começou
          </p>

          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Como designer de Experiência do Usuário (UX), embarquei em uma
            jornada desafiadora para melhorar a eficiência e eficácia do
            trabalho investigativo da Secretaria de Segurança de Minas Gerais
            por meio do poder do Processamento de Linguagem Natural (NLP)
            organizado pelo Seed Gov. O objetivo do projeto é desafiar Startups
            a criar uma solução que preveja crimes utilizando o texto de campo
            aberto dos Boletins de Ocorrência das delegacias de Minas Gerias.
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Fui contratada como UX designer por uma Startup que se inscreveu no
            projeto e foi selecionada. Diante do desafio, a empresa entendeu que
            um profissional de UX era necessário para criar uma solução. O projeto foi promovido pelo SEED GOV MG e está em andamento no presente momento.
            O SEED GOV de Minas Gerais quer trazer inovação aos processos dos serviços públicos do estado.
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Este projeto representa um processo abrangente de design de UX que
            abordou questões do mundo real, desde análise de dados até testes de
            usuário, e resultou em uma ferramenta valiosa para o campo da
            segurança pública.
          </p>
        </div>
      </div>
      <div>
       
      </div>
      <section className="block sm:flex sm:gap-10 w-full">
      <div className="sm:w-1/4"></div>
      <div className="flex justify-end flex-col sm:w-2/3">
      <img
          src={Exemple}
          className="w-full h-12 rounded-xl  cursor-pointer shadow-lg sm:shadow-none"
        />
        <p className="font-general-regular mt-8 mb-4 text-primary-dark dark:text-primary-light text-3xl font-bold">
          Definição do Problema:
        </p>
        <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
          A jornada de UX começou com uma pesquisa minuciosa e entrevistas com os
          Stakeholders - um time formado por Delegados, Investigadores e Estatísticos
          - que estão à frente do projeto. Lidando com usuários diversos,
          incluindo investigadores, detetives e estatísticos, era crucial obter
          insights sobre seus pontos problemáticos numa investigação policial através do BO. Esse
          processo revelou o desafio de extrair informações relevantes encontrados no campo aberto dos 
          Boletins (em que a vitima relata o crime para o delegado e o escrivão). Nessa primeira etapa, tivemos apenas 50 dias.
        </p>
        <div>
        <img
          src={img4}
          className="w-full h-12 rounded-xl cursor-pointer shadow-lg sm:shadow-none"
        />
        </div>
        <p className="font-general-regular mt-8 mb-4 text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
          Design Thinking e Ideação:
        </p>
        <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
          O processo de UX envolveu ideias, sessões de brainstorming e esboços
          de conceitos para explorar várias soluções. Era essencial conceber uma
          interface de usuário intuitiva que permitisse aos usuários interagir
          perfeitamente com o sistema impulsionado pela NLP. O desafio era
          transformar a análise de dados complexos em uma experiência amigável
          ao usuário.
        </p>
        <img
          src={img2}
          className="w-full h-12 rounded-xl mb-4  cursor-pointer shadow-lg sm:shadow-none"
        />
        <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
          Prototipagem e Testes:
        </p>
        <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
          Utilizei ferramentas de prototipagem rápida para criar wireframes
          interativos e maquetes do sistema. Esses protótipos foram testados
          rigorosamente com potenciais usuários finais, incluindo investigadores
          da polícia, para coletar feedback e fazer melhorias iterativas. Os
          testes de usuário forneceram informações valiosas que orientaram o
          processo de design.
          Nesse ponto, foi super importante a tese da Paula Torres de testar e testar rápido.
          Tinha uma reunião semanal com um policial civil para testar a solução, colher feedbacks, anotar ponteciais pontos de atenção, e outras coisas que surgiam na conversa.
        </p>
       
        <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
          Integração de Dados e Implementação:
        </p>
        <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
          Trabalhando em estreita colaboração com uma equipe de dados, integrei
          dados reais da aplicação da lei no sistema. Isso exigiu o entendimento
          das nuances de diferentes tipos de relatórios policiais, como fraudes,
          roubos e crimes contra o patrimônio, e o desenvolvimento de algoritmos
          para análises baseadas em NLP. Foi um processo complexo que demandava
          um profundo entendimento tanto do design de UX quanto da ciência de
          dados.
        </p>
        <img
          src={img3}
          className="w-full h-12 rounded-xl mb-4  cursor-pointer shadow-lg sm:shadow-none"
        />
        <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
          Desafios Superados:
        </p>
        <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
          Um dos desafios mais significativos que tivemos foi lidar com a natureza não
          estruturada do texto narrativo nos relatórios policiais. Projetar uma
          solução que pudesse extrair informações-chave com precisão desses
          dados não estruturados foi uma tarefa complexa, pois não existe padrão. A vitima fala, o escrivão redige da forma como está ouvindo, ou seja, muitos Boletins eram muito dificieis do Modelo extrair informações valiosas para as análises. Além disso,
          garantir que a interface fosse amigável para indivíduos com diferentes
          níveis de conhecimento técnico dentro da aplicação da lei apresentou
          outro desafio. Porém, com a evolução semanal do protótipo, criei um protótipo adequado ao público.
        </p>
        <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
          Resultados e Impacto:
        </p>
        <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
          O projeto passou de fase. O trabalho terá continuidade e a solução
          continuará sendo aprimorada. A solução final, um sistema amigável
          movido por NLP, teve um relevante no processo de trabalho pois os Stakeholders conseguiram identificar valor na solução: encontraram padrões de crimes e os ajudaram a investigar várias quadrilhas que comentem golpes digitais. Permite aos investigadores extrair informações acionáveis dos
          Assim, acelerando investigações e aprimorando a segurança pública de Minas Gerais.
        </p>
        <img
          src={gif}
          className="w-full h-12 rounded-xl mb-4 cursor-pointer shadow-lg sm:shadow-none"
        />
        <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
          Conclusão:
        </p>
        <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
          Este projeto me trouxe mais poder ao meu  processo e pensamento de design
          centrado no usuário somado à inovação que a PNL traz ao Serviço Público Brasileiro. Demonstra como os princípios de UX
          podem ser aplicados para resolver desafios do mundo real e resultar em
          uma solução que melhora a vida e o trabalho dos profissionais da
          segurança civil do Brasil.
        </p>
      </div>
      </section>
    </motion.div>
  );
};

export default ProjectInfo;
