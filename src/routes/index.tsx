import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ArrowRight, Check, ChefHat, Clock3, Flame, Heart, Leaf, LockKeyhole,
  ShieldCheck, Smartphone, Star, Utensils, Zap
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "150 Marmitas Fitness | Receitas práticas para a semana" },
      { name: "description", content: "150 receitas fitness práticas para organizar suas marmitas e facilitar a alimentação durante a semana." },
      { property: "og:title", content: "150 Marmitas Fitness" },
      { property: "og:description", content: "Receitas práticas, saudáveis e deliciosas para sua semana." },
    ],
  }),
});

const benefits = [
  { icon: Clock3, title: "Economize tempo", text: "Organize suas refeições sem passar horas na cozinha." },
  { icon: Leaf, title: "Mais equilíbrio", text: "Ideias variadas para montar pratos coloridos e completos." },
  { icon: Wallet, title: "Planeje melhor", text: "Aproveite os ingredientes e organize as compras da semana." },
  { icon: Heart, title: "Comida de verdade", text: "Receitas práticas para deixar a rotina mais gostosa." },
  { icon: Utensils, title: "Variedade no cardápio", text: "Tenha novas combinações para não cair na mesmice." },
  { icon: Zap, title: "Praticidade diária", text: "Passo a passo simples para facilitar o preparo." },
];

function Wallet() {
  return <span className="wallet-icon" aria-hidden="true">R$</span>;
}

const recipes = ["Frango grelhado com legumes", "Carne moída com arroz e brócolis", "Frango cremoso com batata-doce"];
const bonus = [
  ["Guia de organização das marmitas", "Planeje o preparo e distribua as refeições da semana."],
  ["Lista de compras inteligente", "Organize os ingredientes antes de ir ao mercado."],
  ["Receitas rápidas para o dia a dia", "Mais ideias simples para variar o cardápio."],
  ["Guia de congelamento e conservação", "Dicas gerais para armazenar suas preparações."],
  ["Planejador semanal", "Um apoio visual para montar sua rotina alimentar."],
];
const faqs = [
  ["Como vou receber o material?", "O material será disponibilizado em formato digital. Os detalhes de acesso serão apresentados na etapa de compra."],
  ["Preciso ter experiência na cozinha?", "Não. A proposta é reunir receitas práticas, com orientações simples para o preparo."],
  ["As receitas são difíceis de fazer?", "A seleção prioriza preparos acessíveis e ingredientes comuns. O tempo pode variar conforme a receita e sua rotina."],
  ["Posso acessar pelo celular?", "Sim. O material digital pode ser consultado em dispositivos compatíveis, como celular, tablet ou computador."],
  ["As marmitas precisam ser consumidas no mesmo dia?", "O armazenamento depende dos ingredientes e do preparo. Siga boas práticas de higiene, refrigeração e conservação dos alimentos."],
];

function ImageSlot({ label, className = "" }: { label: string; className?: string }) {
  return <div className={`image-slot ${className}`}><div className="slot-mark"><ChefHat size={24} /></div><span>{label}</span></div>;
}

function SectionTitle({ eyebrow, title, highlight }: { eyebrow?: string; title: ReactNode; highlight?: string }) {
  return <div className="section-title">{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title} {highlight && <em>{highlight}</em>}</h2><div className="title-line" /></div>;
}

function DisabledButton({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <button className={`cta-button ${light ? "cta-light" : ""}`} type="button" disabled aria-disabled="true">{children}<ArrowRight size={17} /></button>;
}

function Index() {
  return (
    <main>
      <div className="announcement"><span>OFERTA ESPECIAL</span> <b>Mais praticidade para a sua semana</b></div>

      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="mini-tag"><Leaf size={14} /> COMIDA PRÁTICA, ROTINA LEVE</div>
          <h1>Suas marmitas da semana sem complicação<span>.</span></h1>
          <p className="hero-lead">150 receitas fitness práticas e deliciosas para você planejar, preparar e aproveitar melhor suas refeições.</p>
          <div className="hero-points"><span><Check size={16} /> Ideias para a semana toda</span><span><Check size={16} /> Receitas fáceis de acompanhar</span><span><Check size={16} /> Acesso digital</span></div>
          <div className="hero-price"><small>A partir de</small><strong>R$ 18,00</strong><span>Pagamento único • Material digital</span></div>
          <DisabledButton>QUERO CONHECER O MATERIAL</DisabledButton>
          <div className="secure-note"><LockKeyhole size={13} /> Ambiente de compra seguro</div>
        </div>
        <div className="hero-visual">
          <div className="hero-blob" />
          <ImageSlot label="Imagem principal do e-book e das marmitas" className="hero-image" />
          <div className="floating-stamp"><strong>150</strong><span>RECEITAS<br/>COMPLETAS</span></div>
          <div className="floating-note"><Clock3 size={17}/><span>Mais praticidade<br/><b>na sua rotina</b></span></div>
        </div>
      </section>

      <section className="benefits-section">
        <div className="section-wrap">
          <SectionTitle eyebrow="MAIS FACILIDADE NO DIA A DIA" title="Benefícios de preparar suas refeições" highlight="com planejamento" />
          <div className="benefit-grid">{benefits.map(({icon: Icon,title,text}) => <article className="benefit-card" key={title}><div className="benefit-icon"><Icon size={22}/></div><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section className="section-wrap recipes-section">
        <SectionTitle eyebrow="UM GOSTINHO DO QUE TE ESPERA" title="Veja algumas receitas" highlight="que você recebe" />
        <p className="section-intro">Opções variadas para montar refeições práticas, coloridas e cheias de sabor.</p>
        <div className="recipe-grid">{recipes.map((name,i)=><article className="recipe-card" key={name}><ImageSlot label="Foto da receita" className="recipe-image"/><div className="recipe-info"><span className="recipe-kicker">RECEITA {String(i+1).padStart(2,"0")}</span><h3>{name}</h3><p>Uma ideia prática para incluir no seu planejamento semanal.</p></div></article>)}</div>
      </section>

      <section className="section-wrap approval-section">
        <SectionTitle eyebrow="NA PRÁTICA, FICA MAIS FÁCIL" title="Quem já preparou," highlight="aprovou!" />
        <p className="section-intro">Inspire-se com combinações e apresentações que podem fazer parte da sua semana.</p>
        <div className="food-gallery">{[1,2,3].map(n=><ImageSlot key={n} label="Foto de marmita preparada" className="food-image"/>)}</div>
        <DisabledButton>QUERO TER ACESSO ÀS RECEITAS</DisabledButton>
      </section>

      <section className="fit-section">
        <div className="section-wrap fit-layout">
          <div><SectionTitle eyebrow="ORGANIZAÇÃO QUE AJUDA" title="Esse material é perfeito para" highlight="sua rotina" /><p className="fit-intro">Para quem quer simplificar o planejamento das refeições e ter mais ideias na hora de cozinhar.</p></div>
          <div className="fit-list">
            {["Quem tem pouco tempo durante a semana","Quem quer organizar as refeições com antecedência","Quem gosta de variar os pratos sem complicar","Quem busca ideias práticas para levar ao trabalho","Quem quer planejar melhor a lista de compras","Quem deseja ter receitas reunidas em um só lugar"].map(t=><div className="fit-item" key={t}><span><Check size={15}/></span>{t}</div>)}
          </div>
        </div>
      </section>

      <section className="section-wrap bonuses-section">
        <SectionTitle eyebrow="E TEM MAIS!" title={<>Você leva <em>5 bônus</em> exclusivos</>} />
        <p className="section-intro">Materiais extras para ajudar a organizar o preparo e aproveitar melhor suas receitas.</p>
        <div className="bonus-list">{bonus.map(([title,text],i)=><article className="bonus-card" key={title}><div className="bonus-cover"><ImageSlot label="Capa do bônus" /></div><div className="bonus-copy"><span className="bonus-label">BÔNUS {i+1}</span><h3>{title}</h3><p>{text}</p></div><div className="bonus-value">EXTRA</div></article>)}</div>
      </section>

      <section className="offers-section" id="ofertas">
        <div className="section-wrap">
          <SectionTitle eyebrow="ESCOLHA SUA OFERTA" title="Comece a organizar suas refeições" highlight="hoje" />
          <p className="section-intro">Escolha a opção que combina com o que você precisa.</p>
          <div className="offer-grid">
            <article className="offer-card offer-featured"><div className="offer-ribbon">MAIS COMPLETO</div><div className="offer-icon"><ChefHat size={27}/></div><h3>150 Marmitas Fitness<br/>Completo</h3><p className="offer-sub">O material principal + os bônus exclusivos.</p><ul>{["150 receitas fitness","Ideias para variar o cardápio","Orientações práticas de preparo","5 materiais bônus","Acesso em formato digital"].map(t=><li key={t}><Check size={15}/>{t}</li>)}</ul><div className="offer-price"><del>De R$ 49,90</del><small>Por apenas</small><strong>R$ 29,00</strong></div><DisabledButton>QUERO O PACOTE COMPLETO</DisabledButton><small className="offer-foot">Pagamento único • Acesso digital</small></article>
            <article className="offer-card"><div className="offer-icon"><Utensils size={27}/></div><h3>150 Marmitas Fitness</h3><p className="offer-sub">O conteúdo principal para começar.</p><ul>{["150 receitas fitness","Ideias para variar o cardápio","Orientações práticas de preparo","Acesso em formato digital"].map(t=><li key={t}><Check size={15}/>{t}</li>)}</ul><div className="offer-price"><del>De R$ 29,90</del><small>Por apenas</small><strong>R$ 18,00</strong></div><DisabledButton>QUERO ESTE MATERIAL</DisabledButton><small className="offer-foot">Pagamento único • Acesso digital</small></article>
          </div>
          <p className="offer-disclaimer">Valores e condições ilustrativos para montagem da página. Confirmar antes de publicar.</p>
        </div>
      </section>

      <section className="guarantee-section">
        <div className="section-wrap guarantee-inner">
          <div className="guarantee-seal"><ShieldCheck size={46}/><span>7 DIAS</span></div>
          <div><span className="eyebrow">SUA COMPRA COM TRANQUILIDADE</span><h2>Garantia de satisfação total</h2><p>Você tem 7 dias para conhecer o material. Se a compra não fizer sentido para você, poderá solicitar o reembolso dentro do prazo e conforme as condições informadas no checkout.</p><span className="guarantee-small">MAIS SEGURANÇA PARA SUA DECISÃO</span></div>
        </div>
      </section>

      <section className="section-wrap reviews-section">
        <SectionTitle eyebrow="OPINIÕES E INSPIRAÇÃO" title="Uma rotina mais prática começa" highlight="com planejamento" />
        <div className="rating-panel"><div className="rating-score"><strong>4.9</strong><div className="stars">★★★★★</div><span>Avaliação geral</span></div><div className="rating-bars">{["5 estrelas","4 estrelas","3 estrelas","2 estrelas","1 estrela"].map((t,i)=><div className="rating-row" key={t}><span>{t}</span><div><i style={{width:[92,6,2,0,0][i]+"%"}}/></div></div>)}</div></div>
        <div className="testimonial-grid">{[1,2,3,4].map(n=><article className="testimonial-card" key={n}><div className="testimonial-top"><span className="avatar-placeholder">{String.fromCharCode(64+n)}</span><div><b>Espaço para avaliação real</b><div className="stars">★★★★★</div></div></div><p>Adicione aqui um depoimento verdadeiro de cliente sobre a experiência com as receitas e o material.</p><ImageSlot label="Foto enviada pelo cliente (opcional)" className="testimonial-image"/></article>)}</div>
        <DisabledButton>QUERO CONHECER O MATERIAL</DisabledButton>
      </section>

      <section className="section-wrap faq-section">
        <SectionTitle eyebrow="AINDA TEM DÚVIDAS?" title="Perguntas frequentes" highlight="(FAQ)" />
        <div className="faq-list">{faqs.map(([q,a])=><details className="faq-item" key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div>
        <DisabledButton>QUERO GARANTIR MEU ACESSO</DisabledButton>
      </section>

      <footer className="footer"><div className="section-wrap footer-inner"><div className="footer-brand"><div className="brand-mark"><ChefHat size={22}/></div><div><b>150 MARMITAS FITNESS</b><span>Planeje, prepare e aproveite.</span></div></div><p>Material digital de receitas e organização alimentar.</p><div className="footer-bottom"><span>© 2026 150 Marmitas Fitness. Todos os direitos reservados.</span><span>Conteúdo informativo. Adapte as receitas às suas necessidades.</span></div></div></footer>
    </main>
  );
}
