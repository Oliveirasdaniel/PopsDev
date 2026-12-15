"use client";

import Image from "next/image";
import { useState } from "react";
import escritorio from "@/public/hero/escritorio.jpg";
import emblema from "@/public/logo/emblema.png";
import { reais } from "@/lib/planos";
import { whatsappLink } from "@/lib/site";
import IconeWhatsapp from "./IconeWhatsapp";

const unitario = 1850;

function Demonstracao() {
  const [quantidade, definirQuantidade] = useState(50);
  const total = reais(quantidade * unitario);

  return (
    <section aria-label="Simulação de orçamento pelo WhatsApp" id="conversa" className="conversa">
      <div className="atendente">
        <Image src={emblema} width={36} height={36} alt="" />
        <strong>Agente PopsDev</strong>
        <span>Simulação</span>
      </div>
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
    </section>
  );
}

export default function Hero() {
  return (
    <>
      <section id="topo" className="capa">
        <Image
          src={escritorio}
          alt=""
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          className="object-cover"
        />
        <div className="wrap abertura">
          <h1 className="titulo-hero">
            Um orçamento <br />
            <span>às 22h14.</span>
          </h1>
          <p className="resumo">
            Mesmo depois do expediente, seu cliente pode receber uma proposta pelo WhatsApp. Criamos
            agentes de IA que usam a sua tabela de preços.
          </p>
          <a className="btn-creme" href="#conversa">
            Ver a conversa <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <section id="agentes-ia" className="wrap secao editorial exemplo">
        <div>
          <h2 className="titulo-secao">E quanto fica se eu pedir o dobro?</h2>
          <p className="lead mt-6">
            Mude a quantidade na conversa e veja o orçamento ser recalculado. Aqui, uma gráfica cobra R$ 18,50
            por ecobag, já com a impressão.
          </p>
          <p className="lead mt-4">
            O agente também pode enviar a proposta em PDF. Se o cliente pedir um desconto fora das regras que
            você definiu, a conversa passa para a sua equipe.
          </p>
          <a
            className="link-verde mt-7 inline-flex items-center gap-2"
            href={whatsappLink(
              "Olá, PopsDev! Vi a conversa das ecobags e queria saber como o agente funcionaria na minha empresa.",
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
