"use client";

import Image from "next/image";
import { useState } from "react";
import emblema from "@/public/logo/emblema.png";
import { reais } from "@/lib/planos";
import { whatsappLink } from "@/lib/site";
import IconeWhatsapp from "./IconeWhatsapp";

const unitario = 1850;

function Demonstracao() {
  const [quantidade, definirQuantidade] = useState(50);
  const total = reais(quantidade * unitario);

  return (
    <section aria-label="Simulação de orçamento pelo WhatsApp" className="conversa">
      <div className="atendente">
        <Image src={emblema} width={36} height={36} alt="" />
        <strong>Agente PopsDev</strong>
        <span>Simulação</span>
      </div>
      <div className="mensagens">
        <p className="cliente">
          Oi! Quanto fica uma encomenda de ecobags com a nossa marca? <small>22:14</small>
        </p>
        <p className="agente">
          Oi! A impressão em uma cor já está incluída. De quantas unidades você precisa? <small>22:14</small>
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
    <section id="topo" className="capa">
      <div className="wrap abertura">
        <div>
          <h1>
            Agentes de IA <br />
            para o seu <br />
            <span>WhatsApp.</span>
          </h1>
          <p className="resumo">
            Seu agente responde a dúvidas e prepara orçamentos a qualquer hora. Quando é preciso negociar, sua
            equipe assume a conversa.
          </p>
          <a
            className="btn-creme"
            href={whatsappLink(
              "Olá, PopsDev! Quero uma demonstração de um agente de IA para o WhatsApp da minha empresa.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconeWhatsapp /> Solicitar demonstração
          </a>
        </div>
        <Demonstracao />
      </div>
    </section>
  );
}
