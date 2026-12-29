"use client";

import { useState } from "react";
import { buscarPlano, reais } from "@/lib/planos";
import { whatsappLink } from "@/lib/site";

const clinica = [
  { nome: "Essencial", valor: 297, lembretes: 0, limite: 1000, foco: "Organizar a recepção",
    itens: ["Respostas a dúvidas administrativas no WhatsApp", "Cadastro de contatos no CRM", "Transferência para a recepção"] },
  { nome: "Profissional", valor: 497, lembretes: 500, limite: 3000, foco: "Cuidar da agenda",
    itens: ["Tudo do Essencial", "Agendamento e remarcação em uma agenda", "Confirmações e lembretes de consulta"] },
  { nome: "Premium", valor: 897, lembretes: 1000, limite: 6000, foco: "Atender por texto e voz",
    itens: ["Tudo do Profissional, com até três agendas", "100 minutos de agente de voz por mês (piloto sob validação técnica)", "Até 100 mensagens de retomada por mês, com autorização"] },
];

function PlanosClinica() {
  const [indice, escolher] = useState(1);
  const atual = clinica[indice];
  const [volume, definir] = useState(2000);
  const numero = (n: number) => n.toLocaleString("pt-BR");
  const excede = volume > atual.limite;
  const mensagem = `Olá, PopsDev! Quero uma demonstração do plano ${atual.nome} para minha clínica. Estimo ${numero(volume)} respostas no WhatsApp por mês.${excede ? " Preciso de uma proposta para volume adicional." : ""}`;
  return (
    <section id="clinicas" aria-labelledby="titulo-clinicas" className="bg-verde-claro">
      <div className="wrap py-16 sm:py-24">
        <h2 id="titulo-clinicas" className="titulo-secao max-w-4xl">Planos de IA para clínicas</h2>
        <p className="mt-5 max-w-2xl text-lg">A PopsDev configura o atendimento e acompanha o consumo. IA e WhatsApp já estão incluídos na mensalidade, dentro dos limites do plano.</p>
        <div className="mt-9 grid gap-3 md:grid-cols-3">
          {clinica.map((p, i) => (
            <button key={p.nome} type="button" aria-pressed={i === indice} onClick={() => escolher(i)}
              className={`rounded-2xl border border-verde/30 p-5 text-left transition hover:border-verde focus-visible:outline-2 focus-visible:outline-offset-4 sm:p-6 ${i === indice ? "bg-verde text-creme" : "bg-creme text-verde-escuro"}`}>
              <span className="flex items-center justify-between gap-2 font-display text-xl font-bold">
                {p.nome}<span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-full border border-current text-sm">{i === indice ? "✓" : ""}</span>
              </span>
              <span className="mt-1 block">{p.foco}</span>
              <span className="mt-4 block"><strong className="font-display text-4xl tracking-tight">{reais(p.valor * 100)}</strong> /mês</span>
              <span className="mt-2 block text-sm">Até {numero(p.limite)} respostas no WhatsApp/mês</span>
              <span className="mt-1 block text-sm">{p.lembretes ? `+ ${numero(p.lembretes)} lembretes ou confirmações/mês` : "Sem lembretes automáticos"}</span>
            </button>
          ))}
        </div>
        <div className="mt-3 grid gap-8 rounded-2xl bg-creme p-6 sm:p-9 md:grid-cols-2 md:gap-14">
          <div>
            <h3 className="font-display text-2xl font-bold">O que inclui o {atual.nome}</h3>
            <ul className="my-5 space-y-3">{atual.itens.map(item => <li className="flex gap-3" key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
            <label htmlFor="volume-ia" className="flex flex-wrap justify-between gap-1 border-t border-verde/20 pt-5">Respostas por mês <strong>{numero(volume)}</strong></label>
            <input id="volume-ia" className="mt-2 h-7 w-full cursor-pointer accent-verde" type="range" min={100} max={7000} step={100} value={volume} onChange={e => definir(Number(e.target.value))} />
            <p className="text-sm" role="status">{excede ? "Acima do limite. Solicite uma proposta para esse volume." : "Volume dentro do plano. Cada mensagem de atendimento enviada pela equipe ou pela IA conta como uma resposta."}</p>
          </div>
          <div aria-live="polite">
            <dl className="space-y-3">
              {[["Mensalidade", atual.valor], ["Implantação única", atual.valor], ["Primeiro mês", atual.valor * 2]].map(([nome, valor]) => (
                <div key={nome} className="flex flex-wrap justify-between gap-2 last:border-t last:border-verde/20 last:pt-4 last:text-xl last:font-bold"><dt>{nome}</dt><dd>{reais(Number(valor)*100)}</dd></div>
              ))}
            </dl>
            <p className="mt-4 text-sm leading-relaxed">Um número da clínica, para atendimento no Brasil. A clínica autoriza a conexão com a Meta. Linha e tarifas de chamadas à parte. Integrações sujeitas a análise. Excedentes e campanhas só com aprovação prévia.</p>
            <a className="mt-6 flex justify-between gap-2 rounded-full bg-verde px-6 py-4 font-semibold text-creme hover:bg-verde-escuro" href={whatsappLink(mensagem)}>{excede ? "Cotar volume extra" : "Pedir demonstração"} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Planos() {
  const oferta = buscarPlano("site")?.oferta;
  const alteracoes = oferta?.adicionais.find((item) => item.id === "alteracoes");

  return (
    <>
      <div id="planos"><PlanosClinica /></div>
      <section id="outros-servicos" className="bg-verde text-creme">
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
