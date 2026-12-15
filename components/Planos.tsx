import { buscarPlano, reais } from "@/lib/planos";
import { whatsappLink } from "@/lib/site";

export default function Planos() {
  const oferta = buscarPlano("site")?.oferta;
  const alteracoes = oferta?.adicionais.find((item) => item.id === "alteracoes");

  return (
    <>
      <section id="planos" className="bg-verde text-creme">
        <div className="wrap editorial py-16">
          <h2 className="titulo-secao">Outros serviços</h2>
          <div>
            <article className="linha" id="site">
              <h3 className="titulo-item">
                <a href={whatsappLink("Olá! Tenho interesse em um site estático.")}>Site estático ↗</a>
              </h3>
              <p>Uma página para apresentar seu trabalho e receber contatos pelo WhatsApp.</p>
              {oferta && (
                <p>
                  {reais(oferta.unico)} em pagamento único, sem alterações após a entrega.{" "}
                  {alteracoes && <>Alterações ilimitadas opcionais por {reais(alteracoes.mensal)}/mês.</>}
                </p>
              )}
            </article>
            <article className="linha" id="crm">
              <h3 className="titulo-item">
                <a href={whatsappLink("Olá! Quero conversar sobre um CRM para minha empresa.")}>
                  CRM sob medida ↗
                </a>
              </h3>
              <p>
                Organize contatos, propostas e próximas ações de cada negociação em um painel. Preço sob
                consulta.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
