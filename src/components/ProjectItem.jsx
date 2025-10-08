import { useState, useEffect } from "react";

export function ProjectItem() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchAllRepos() {
      try {
        let allRepos = [];
        let page = 1;
        let hasMore = true;

        // 🔁 Faz loop até não haver mais repositórios
        while (hasMore) {
          const response = await fetch(
            `https://api.github.com/users/osandrofelipe/repos?per_page=100&page=${page}`
          );
          const data = await response.json();

          if (data.length === 0) {
            hasMore = false;
          } else {
            allRepos = [...allRepos, ...data];
            page++;
          }
        }

        // 🔹 Aqui você escolhe os repositórios específicos
        const allowedRepos = ["valuecoins", "landing_lyvia", "dnc-sales-dashboard-ssf"];

        // 🔹 Filtra apenas os que você quer exibir
        const filtered = allRepos
          .filter((repo) => allowedRepos.includes(repo.name))
          .map((repo, index) => ({
            id: repo.id,
            image: `/img${index + 1}.png`,
            title: repo.name,
            description:
              repo.description || "Este repositório ainda não possui descrição.",
            html_url: repo.html_url,
          }));

        setProjects(filtered);
      } catch (error) {
        console.error("Erro ao buscar repositórios:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchAllRepos();
  }, []);

  return (
    <section id="projetos" className="w-full bg-white py-12 max-sm:py-6">
      <div className="max-w-[1224px] ml-36 px-4 sm:px-0 lg:px-8 max-sm:mx-0">
        <h2 className="text-[22px] font-normal text-[#21243D] mb-[30px] max-sm:text-center max-sm:mb-6">
          Projetos
        </h2>

        {isLoading ? (
          <div className="text-center text-[20px] text-[#21243D] mr-[151px] animate-pulse max-sm:mb-10 max-sm:mr-0 max-sm:text-[20px]">
            Carregando projetos...
          </div>
        ) : (
          projects.map((project, index) => (
            <div
              key={project.id}
              className={`flex flex-col md:flex-row items-center md:items-start max-sm:gap-6 gap-[58px] pb-[35px] mr-[151px] max-sm:m-0 ${
                index !== projects.length - 1
                  ? "border-b border-[#E0E0E0] mb-[31px] max-sm:mb-10"
                  : "border-b border-[#E0E0E0] mb-[31px] max-sm:mb-10"
              }`}
            >
              {/* Imagem */}
              <div className="flex justify-center md:justify-start">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-[246px] h-[184px] object-cover rounded-[6px] shadow-md transition-transform duration-400 hover:scale-105 max-sm:w-auto max-sm:h-auto"
                />
              </div>

              {/* Texto */}
              <div className="w-full md:w-2/3 text-center md:text-left">
                  <a
                  href={project.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-[#007acc] font-medium"
                >
                  <h3 className="font-bold text-[#21243D] text-[30px]">
                    {project.title}
                  </h3>
                <p className="text-[16px] mt-2 text-[#21243D] leading-relaxed max-sm:px-20 max-sm:text-justify">
                  {project.description}
                </p>
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
