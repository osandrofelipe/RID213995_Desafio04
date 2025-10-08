export function Hero({ name = "Sandro Felipe", role = "Desenvolvedor Full-stack" }) {
    return (
        <section className="px-[165px] py-16 max-w-3xl text-justify max-sm:px-6">
            <h1 className="text-[44px] md:text-4xl font-bold leading-[60px] text-[#21243D] max-sm:text-3xl">
                Olá, eu sou {name} <br /> {role}
            </h1>
            <p className="mt-12 text-[16px] text-[#21243D] leading-relaxed">
                Olá! Sou Sandro dos Santos Felipe, profissional com mais de 15 anos de experiência em infraestrutura de TI, monitoramento e automação, atualmente em transição para a área de Desenvolvimento Web. Tenho conhecimento em frontend e backend, além de experiência com DevOps, CI/CD e computação em nuvem (AWS, Azure, Google Cloud).
            </p>
                  {/* Botão de download */}
      <a
        href="/resumo.pdf"
        download
        className="inline-block mt-10 bg-red-500 text-white text-[20px] font-medium px-5 py-2 rounded hover:bg-red-600 transition"
      >
        Download resumo
      </a>
        </section>
    );
}