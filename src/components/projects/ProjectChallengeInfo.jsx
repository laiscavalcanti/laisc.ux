import challenge1 from "../../images/challenge1.png";
import challenge2 from "../../images/challenge2.png";
import challenge3 from "../../images/challenge3.png";
import challenge4 from "../../images/challenge4.png";
import challenge5 from "../../images/challenge5.png";
import challenge6 from "../../images/challenge6.png";
import challenge7 from "../../images/challenge7.png";
import challenge8 from "../../images/challenge8.png";
import challenge9 from "../../images/challenge9.png";
import challenge10 from "../../images/challenge10.png";
import challenge11 from "../../images/challenge11.png";
import challenge13 from "../../images/challenge13.png";
import challenge14 from "../../images/challenge14.png";
import challenge15 from "../../images/challenge15.png";
import challenge16 from "../../images/challenge16.png";

import { motion } from "framer-motion";

const ProjectChallengeInfo = () => {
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
                  <span className="ml-2 py-8 ">
                    98 Alunos regulares da Escola de Design UX da plataforma
                    Alura. Idade média do público desenvolvedor (25 a 30 anos).
                  </span>
                </div>
                <div className="">
                  <span className="font-bold py-8">Website: </span>
                  <a
                    className={
                      "hover:underline hover:text-indigo-500 dark:hover:text-indigo-400 cursor-pointer duration-300 ml-2"
                    }
                    aria-label="Project Website and Phone"
                    target="_blank"
                    href="https://www.igc.ufmg.br/"
                  >
                    www.igc.ufmg.br/
                  </a>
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
              Planejamento e gerenciamento do projeto, moderação dos fóruns e
              suporte técnico, prototipagem.
            </p>
          </div>
          <div className="mb-7">
            <p className="font-general-regular text-2xl sm:text-base font-semibold text-ternary-dark dark:text-ternary-light mb-2">
              Tools & Technologies
            </p>
            <div className="mb-7">
              <p className="font-general-regular text-primary-dark dark:text-ternary-light">
                Figma, Wordpress, Trello
              </p>
            </div>
          </div>
        </div>
        <div className="w-full sm:w-2/3 text-left mt-10 sm:mt-0">
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-4xl font-bold mb-7">
            Como tudo começou
          </p>

          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            A Alura é uma das maiores plataformas de ensino no Brasil, com mais
            de meio milhão de alunos em mais de 15 países e uma formação diversa
            que abrange Data Science, Design, Mobile, Devops, Gestão e
            Programação. Desde 2019, faço parte da equipe de Design UX da Alura,
            tendo a oportunidade de desenvolver não apenas formações em UX, mas
            experiências paralelas à formação regular também. Sem dúvida, uma
            das experiências mais interessantes foi a da Challenge de UX/UI da
            Alura em fevereiro a março de 2022.
          </p>
          <img
            src={challenge1}
            className="w-full h-12 rounded-xl py-2 cursor-pointer shadow-lg sm:shadow-none"
          />
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            A partir de um case de negócios de uma empresa fictícia (a Alura
            Bank), os futuros desginers UX/UI foram desafiados a construir
            soluções, e com o suporte técnico da equipe de UX, desenvolver seus
            primeiros protótipos que seriam mais tarde utilizados na construção
            de seus portfólios. O intuito desse projeto é desenvolver o lado
            prático dos alunos.
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Nesse projeto, participei como um das instrutoras, mentroras e na
            parte organizativa ao longo de um mês e meio.
          </p>
        </div>
      </div>
      <div></div>
      <section className="block sm:flex sm:gap-10 w-full">
        <div className="sm:w-1/4"></div>
        <div className="flex justify-end flex-col sm:w-2/3">
          <p className="font-general-regular mt-8 mb-4 text-primary-dark dark:text-primary-light text-3xl font-bold">
            Problema e Solução: Alura Banks
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Em nosso Challenge, desenhamos o seguinte cenário:
            <br></br>
            <br></br>A Alura Banks é uma empresa consolidada no ramo das
            Fintechs e, assim como os seus concorrentes, disponibiliza um
            aplicativo para seus usuários. Neste aplicativo, há funções básicas
            como: consulta de saldo, movimentações de dinheiro, pagamento de
            boletos, entre outros. Nos últimos 6 meses, porém, a empresa começou
            a perder clientes. O gerente de contas acompanhou o funil de
            engajamento e trouxe alguns pontos:
          </p>
          <div>
            <br></br>
            <img
              src={challenge2}
              className="w-full h-12 rounded-xl  cursor-pointer shadow-lg sm:shadow-none"
            />
          </div>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            A partir do problema, desenvolvemos uma pesquisa para entender mais
            sobre o perfil dos brasileiros que usam aplicativo de bancos. A
            pesquisa foi feita através do google forms e teve 81 respostas. Um
            resumo:
          </p>
          <img
            src={challenge3}
            className="w-full h-12 rounded-xl  cursor-pointer shadow-lg sm:shadow-none"
          />
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            E em cima da pesquisa foi criada uma persona:
          </p>
          <img
            src={challenge4}
            className="w-full h-12 rounded-xl  cursor-pointer shadow-lg sm:shadow-none"
          />
          <p className="font-general-regular mt-8 mb-4 text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
            Funcionalidades:
          </p>

          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Nesse cenário fictício, resolvi desenvolver o projeto junto com os
            alunos, com o desafio de gerar uma nova funcionalidade em cima do
            perfil dos usuários e que irão utilizar a Alura Banks.
            <br></br>O projeto de referência escolhido foi uma feature de
            investimentos da bolsa de valores que desenvolvi ao longo das
            live-designs com os alunos através do Discord.
            <br></br>
            Coordenei junto com os alunos um processo de Desk Research sobre o
            perfil do investidor brasileiro, dessa forma, pudemos conhecer o que
            estava sendo praticado em termos de investimentos, assim como por
            onde o investimento acontece.
          </p>
          <br></br>

          <img
            src={challenge5}
            className="w-full h-12 rounded-xl cursor-pointer mb-8 shadow-lg sm:shadow-none"
          />
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            O próximo etapa foi fazer uma pesquisa de mercado para entender mais
            sobre outros bancos que trabalham com investimentos, como Itaú,
            Nubank e Caixa Econômica Federal.
          </p>
          <img
            src={challenge6}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />
          <img
            src={challenge7}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
            Protótipos
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Nessa etapa, desenvolvi a parte de prototipação em cima de pesquisa
            feia entendendo como o fluxo da compra de uma ação funciona.
            <br></br>
            Segue o fluxo do usuário dentro do aplicativo da Alura Banks, desde
            o login até a compra de uma ação.
          </p>
          <img
            src={challenge8}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />

          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Depois, desenvolvemos o protótipo de baixa fidelidade, os
            wireframes.
          </p>

          <img
            src={challenge9}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />

          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Já a etapa de Style Guide foi uma das quais mais gerou engakamento e
            dúvidas por parte dos alunos, por terem dificuldades em desenvolver
            essa etapa do projeto.
          </p>
          <img
            src={challenge10}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />

          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Finalmente, desenvolvi a documentação do protótipo, as telas que
            demonstram como o será o produto final.
          </p>
          <img
            src={challenge11}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />
          <img
            src={challenge13}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />

          <img
            src={challenge14}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />

          <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
            Reflexão
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Uma preocupação da equipe no momento de elaborar o estudo de caso
            era o de deixá-lo amplo o suficiente para que os alunos tivessem a
            total liberdade de experimentar e sugerir novas funcionalidades.
          </p>
          <img
            src={challenge15}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Para auxiliá-los nesse processo, conduzimos uma série de
            live-designs através dos canais de voz e vídeo do Discord. Logo nos
            primeiros encontros, percebemos que os alunos estavam encontrando
            dificuldades para pôr em prática as suas ideias. Por isso, sugeri o
            desenvolvimento de um protótipo de referência “do zero”, para que os
            alunos pudessem acompanhar em tempo real todas as etapas de um
            projeto em UX, do planejamento à execução, desde o sitemap até o
            hand off.
          </p>
          <img
            src={challenge16}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            O Challenge foi um sucesso incontestável, com mais de 30 protótipos
            desenvolvidos ao final do percurso. Os alunos se sentiram orgulhosos
            por conseguirem se organizar em grupos e conduzir um projeto em UX
            do início ao fim, e todos eles incluíram os protótipos em seus
            portfólios. Pessoalmente, o projeto foi um marco porque me permitiu
            não apenas aprofundar em habilidades de em UX, mas colocar em
            prática muito que aprendi a respeito de gestão e didática na Alura.
            O aplicativo da Alura Banks tem uma interface amigável e consegue
            traduzir um processo às vezes intimidador, como a compra de ações,
            em um procedimento intuitivo e prazeroso.
          </p>
        </div>
      </section>
    </motion.div>
  );
};

export default ProjectChallengeInfo;
