"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import emblema from "@/public/logo/emblema.png";
import { reais } from "@/lib/planos";
import { whatsappLink } from "@/lib/site";
import IconeWhatsapp from "./IconeWhatsapp";

const unitario = 1850;

const exemplos = {
  Atendimento: {
    pedido: "Oi! Meu pedido já saiu para entrega?",
    resposta: "Oi, Ana! O pedido 482 saiu às 9h. A previsão de entrega é até as 15h de hoje.",
    registro: "O agente consultou o status do pedido na loja e respondeu pelo WhatsApp.",
  },
  Vendas: {
    pedido: "Você consegue me lembrar de falar com a Marina amanhã? Ela quer fechar a proposta.",
    resposta: "Agendei um lembrete para amanhã às 9h e anexei a proposta ao contato da Marina.",
    registro: "O agente registrou a próxima ação no CRM e atualizou o histórico da negociação.",
  },
  Financeiro: {
    pedido: "Quais pagamentos ainda precisam de conferência?",
    resposta:
      "Dois pagamentos estão sem identificação. Separei os comprovantes e a lista de cobranças em aberto para você conferir.",
    registro: "O agente comparou os lançamentos da planilha e organizou as pendências para revisão.",
  },
};

type Cenario = keyof typeof exemplos | "Orçamento";
const cenarios: Cenario[] = ["Atendimento", "Vendas", "Financeiro", "Orçamento"];

function Demonstracao() {
  const [cenario, selecionar] = useState<Cenario>("Atendimento");
  const exemplo = cenario === "Orçamento" ? null : exemplos[cenario];
  const [quantidade, definirQuantidade] = useState(50);
  const total = reais(quantidade * unitario);

  return (
    <section aria-label="Simulação de agentes de IA" id="conversa" className="conversa">
      <div className="atendente">
        <Image src={emblema} width={36} height={36} alt="" />
        <strong>Agente PopsDev</strong>
        <span>Simulação</span>
      </div>
      <div role="group" aria-label="Escolha uma simulação" className="grid grid-cols-2 gap-2 px-4 pt-4">
        {cenarios.map((nome) => (
          <button
            key={nome}
            type="button"
            aria-pressed={cenario === nome}
            onClick={() => selecionar(nome)}
            className="min-h-11 rounded-lg border border-verde/40 text-sm font-semibold hover:border-verde aria-pressed:bg-verde aria-pressed:text-creme"
          >
            {nome}
          </button>
        ))}
      </div>
      {exemplo ? (
        <div aria-live="polite">
          <div className="mensagens">
            <p className="cliente">{exemplo.pedido}</p>
            <p className="agente">{exemplo.resposta}</p>
          </div>
          <p className="legenda">{exemplo.registro}</p>
        </div>
      ) : (
        <>
          <div className="mensagens">
            <p className="cliente">
              Boa noite! Vocês fazem ecobags com a logo da empresa? Queria um orçamento. <small>22:14</small>
            </p>
            <p className="agente">
              Boa noite! Fazemos sim, com impressão em uma cor. Quantas você precisa? <small>22:14</small>
            </p>
            <div role="group" aria-label="Escolha a quantidade de ecobags" className="quantidades">
              {[25, 50, 100].map((numero) => (
                <button
                  type="button"
                  key={numero}
                  aria-pressed={numero === quantidade}
                  onClick={() => definirQuantidade(numero)}
                >
                  {numero} un.
                </button>
              ))}
            </div>
            <div className="agente proposta" aria-live="polite" aria-atomic="true">
              <p>Aqui está o orçamento para {quantidade} ecobags.</p>
              <div className="valor">
                <span>
                  {quantidade} × {reais(unitario)}
                </span>
                <strong>{total}</strong>
              </div>
              <details>
                <summary>Ver orçamento</summary>
                <p>
                  Ecobag de algodão, 35 × 40 cm. Estampa em uma face. Retirada na loja em 7 dias úteis após
                  aprovação da arte.
                </p>
              </details>
            </div>
          </div>
          <p className="legenda">Escolha uma quantidade para testar. Valores fictícios.</p>
        </>
      )}
    </section>
  );
}

function FundoPopsDev() {
  const ref = useRef<HTMLVideoElement>(null);
  const [rodando, setRodando] = useState(false);
  const [falhou, setFalhou] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const el = ref.current;
    if (!el) return;
    const reduzir = () => { if (media.matches) el.pause(); };
    const rede = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!media.matches && !rede?.saveData) void el.play().catch(() => {});
    media.addEventListener("change", reduzir);
    return () => media.removeEventListener("change", reduzir);
  }, []);
  return (
    <>
      <picture aria-hidden="true">
        <source media="(orientation: portrait)" srcSet="/hero/PopsDev-Hero-mobile.webp" />
        <Image src="/hero/PopsDev-Hero-desktop.webp" alt="" unoptimized priority fill
          style={{objectFit:"cover",objectPosition:"center"}} />
      </picture>
      <video ref={ref} muted playsInline loop preload="none" aria-hidden="true"
        style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",pointerEvents:"none"}}
        onPlaying={() => { setFalhou(false); setRodando(true); }} onPause={() => setRodando(false)}
        onError={(event) => { if (event.currentTarget.error) setFalhou(true); }} hidden={falhou}>
        <source media="(orientation: portrait)" src="/hero/PopsDev-Hero-mobile.mp4" type="video/mp4" />
        <source src="/hero/PopsDev-Hero-desktop.mp4" type="video/mp4" />
      </video>
      {!falhou && <button type="button"
        aria-label={rodando ? "Pausar vídeo de fundo" : "Reproduzir vídeo de fundo"}
        onClick={() => {
          const el = ref.current;
          if (!el) return;
          if (el.paused) void el.play().catch(() => setFalhou(true));
          else el.pause();
        }}
        style={{position:"absolute",right:18,bottom:18,zIndex:2,width:44,height:44,border:"1px solid #ffffff73",borderRadius:"50%",color:"#fff",background:"#10271cc2",fontSize:16}}>
        <span aria-hidden="true" style={rodando ? {display:"block",margin:"auto",width:12,height:16,borderInline:"4px solid white"} : {display:"block",margin:"auto",width:0,height:0,borderTop:"8px solid transparent",borderBottom:"8px solid transparent",borderLeft:"13px solid white"}} />
      </button>}
    </>
  );
}

export default function Hero() {
  return (
    <>
      <section id="topo" className="capa">
        <FundoPopsDev />
        <div className="wrap abertura">
          <h1 className="titulo-hero">
            Um time que <br />
            <span>nunca dorme.</span>
          </h1>
          <p className="resumo">
            Criamos agentes de IA para atender seus clientes, acompanhar vendas e organizar a rotina da sua
            empresa, 24 horas por dia.
          </p>
          <a className="btn-creme" href="#agentes-ia">
            Ver exemplos <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <section id="agentes-ia" className="wrap secao editorial exemplo">
        <div>
          <h2 className="titulo-secao">O que toma tempo da sua equipe?</h2>
          <p className="lead mt-6">
            Pode ser consultar um pedido, lembrar de retomar uma venda ou conferir uma planilha. Escolha uma das
            simulações para ver como um agente pode ajudar.
          </p>
          <p className="lead mt-4">
            A gente conecta o agente às ferramentas que você usa e combina com você quais tarefas ele pode
            executar e quais precisam de aprovação.
          </p>
          <a
            className="link-verde mt-7 inline-flex items-center gap-2"
            href={whatsappLink(
              "Olá, PopsDev! Quero entender quais tarefas da minha empresa posso automatizar com agentes de IA.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconeWhatsapp /> Conversar sobre meu negócio
          </a>
        </div>
        <Demonstracao />
      </section>
    </>
  );
}

