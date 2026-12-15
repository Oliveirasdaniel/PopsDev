import { buscarPlano, reais } from "@/lib/planos";
import { whatsappLink } from "@/lib/site";

const etapas = [
  [
    "Atendimento",
    "O agente consulta seu catálogo, responde dúvidas e pede os detalhes que faltam para montar a proposta.",
  ],
  [
    "Orçamento",
    "O sistema calcula o total com a sua tabela de preços. O cliente pode receber a proposta em PDF pelo WhatsApp.",
  ],
  [
    "Negociação",
    "Se o cliente pedir um desconto fora das regras ou quiser falar com alguém, o agente passa a conversa para sua equipe.",
  ],
];

export default function Planos() {
  const oferta = buscarPlano("site")?.oferta;
  const alteracoes = oferta?.adicionais.find((item) => item.id === "alteracoes");

  return (
    <>
      <section id="agentes-ia" className="wrap secao editorial">
        <div>
          <h2 className="titulo-secao">Da primeira mensagem à proposta.</h2>
          <p className="lead mt-6">
            Você define preços, prazos e quando assumir a conversa. A PopsDev configura o agente e testa esses
            cenários com você antes de ativá-lo.
          </p>
          <a className="link-verde mt-6 inline-block" href="#contato">
            Consultar valores de implantação
          </a>
        </div>
        <div>
          {etapas.map(([titulo, texto]) => (
            <article className="linha" key={titulo}>
              <h3 className="titulo-item">{titulo}</h3>
              <p>{texto}</p>
            </article>
          ))}
        </div>
      </section>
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
