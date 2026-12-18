import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { ArrowRight, ArrowUpRight, Check, CheckCheck, ChevronLeft, Code2, Globe, Mail, MapPin, MessageSquare, MoreVertical, Pause, Play, Signal, Sparkles, Video, Phone, X } from "lucide-react";
import setup from "@/assets/programming-illustration.asset.json";
import portrait from "@/assets/vitoria.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Vitória Benetoli | Sites, sistemas e IA em Campinas" },
    { name: "description", content: "Sites profissionais, sistemas sob medida e agentes de IA para empresas de Campinas e região. Tecnologia simples, feita para o seu negócio." },
    { property: "og:title", content: "Vitória Benetoli | Tecnologia para o seu negócio" },
    { property: "og:description", content: "Sites, sistemas e agentes de IA para atrair clientes e organizar seu negócio em Campinas e região." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Home,
});

function WhatsApp({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.65 7.42L3 20.5l1.45-4.7A8.5 8.5 0 1 1 20.5 11.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="M8.3 7.5c-.6 0-1.2.7-1.2 1.5 0 2.5 3.9 6.4 6.5 6.4.9 0 1.7-.8 1.7-1.4l-2-1.2-.9 1c-1.5-.6-2.6-1.7-3.2-3.2l.9-.9-1.1-2.2Z" fill="currentColor"/></svg>;
}

const messages = [
  { sender: "Cliente", text: "Oi! Vocês ainda estão atendendo hoje?", time: "14:02" },
  { sender: "Atendimento", text: "Oi! 😊 Estamos sim. Quer que eu já reserve um horário pra você?", time: "14:02" },
  { sender: "Cliente", text: "Pode ser 15h?", time: "14:03" },
  { sender: "Atendimento", text: "Fechado! Agendei às 15h e te mando um lembrete mais tarde 👍", time: "14:03" },
];

function PhoneDemo() {
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  return <div className={`demo-stage ${paused ? "is-paused" : ""}`}>
    <div className="phone-label"><span className="status-dot"/> Seu negócio, sempre conectado</div>
    <div className="phone-shell" aria-label="Demonstração visual de atendimento no WhatsApp">
      <div className="phone-screen">
        <div className="phone-status"><span>9:41</span><div className="dynamic-island"/><span className="phone-status-icons"><Signal size={13}/><span className="battery"/></span></div>
        <div className="chat-header"><ChevronLeft size={21}/><div className="chat-avatar"><Sparkles size={18}/></div><div className="chat-contact"><strong>Seu negócio</strong><span>online</span></div><Video size={18}/><Phone size={16}/><MoreVertical size={17}/></div>
        <div className="chat-body"><span className="chat-day">HOJE</span><span className="chat-security">As mensagens são protegidas com<br/>criptografia de ponta a ponta.</span>
          {messages.map((message, index) => <div key={message.text} className={`chat-message message-${index} ${message.sender === "Atendimento" ? "outgoing" : "incoming"}`}><span className="sr-only">{message.sender}: </span>{message.text}<span className="message-time">{message.time}{message.sender === "Atendimento" && <CheckCheck size={13}/>}</span></div>)}
        </div>
        <div className="chat-bottom"><span>Atendimento que aproxima.</span><CheckCheck size={17}/></div>
        <div className="home-indicator"/>
      </div>
    </div>
    <div className="demo-caption"><span>Demonstração de atendimento com IA</span>{ready && <button type="button" aria-label={paused ? "Retomar animação" : "Pausar animação"} onClick={() => setPaused(!paused)}>{paused ? <Play size={12}/> : <Pause size={12}/>}</button>}</div>
  </div>;
}

const whatsappUrl = "https://wa.me/5519982475684";

function Home() {
  return <>
    <header className="site-header"><div className="container header-inner"><a className="wordmark" href="#inicio">Vitória Benetoli<span>.</span></a><nav aria-label="Navegação principal"><a href="#servicos">Serviços</a><a className="button button-small" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsApp size={18}/><span>Chamar no WhatsApp</span></a></nav></div></header>
    <main>
      <section id="inicio" className="hero"><img className="hero-background" src={setup.url} alt="" width={1792} height={1008} fetchPriority="high"/><div className="hero-overlay"/><div className="container hero-content"><div className="hero-copy"><div className="eyebrow"><span/> TECNOLOGIA COM PROPÓSITO</div><h1>Seu negócio cresce quando o digital <span>trabalha por você.</span></h1><p>Crio sites, sistemas e agentes de IA para empresas de Campinas e região que querem atrair mais clientes e construir autoridade online, sem precisar entender nada de tecnologia.</p><div className="hero-buttons"><a className="button" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsApp/>Falar comigo agora<ArrowUpRight size={17}/></a><a className="button button-outline" href="#servicos">Ver serviços<ArrowRight size={17}/></a></div><div className="hero-assurances"><span><Check/>Prazo definido para cada projeto.</span><span><Check/>Você fala direto comigo.</span><span><Check/>Feito para o seu negócio.</span></div></div><PhoneDemo/></div><div className="hero-footnote"><span>CAMPINAS E REGIÃO</span><span>SITES <i/> SISTEMAS <i/> INTELIGÊNCIA ARTIFICIAL</span></div></section>
      <section className="section problem-section" id="problema"><div className="container"><div className="section-heading"><span className="eyebrow">MENOS COMPLICAÇÃO. MAIS POSSIBILIDADES.</span><h2>Você reconhece alguma<br className="desktop-break"/> dessas situações?</h2><p>A tecnologia certa muda a forma como o seu negócio funciona.</p></div><div className="comparison-grid"><article className="comparison-card before"><div className="card-title"><span className="title-icon"><X size={19}/></span><h3>Hoje, sem estrutura</h3><span className="small-label">O DESAFIO</span></div><ul><li><X/>Não tem clareza se o site gera demanda de clientes para o negócio.</li><li><X/>Mensagens no WhatsApp ficam horas sem resposta e a venda esfria.</li><li><X/>Agenda, cadastro e pedidos ficam no caderno ou espalhados em grupos e planilhas.</li></ul></article><article className="comparison-card after"><div className="card-title"><span className="title-icon"><Check size={19}/></span><h3>Depois, comigo</h3><span className="small-label">A SOLUÇÃO</span></div><ul><li><Check/>Uma página profissional para apresentar seu negócio e facilitar o contato com clientes.</li><li><Check/>Um agente que pode auxiliar no atendimento, responder dúvidas frequentes e encaminhar os clientes conforme a necessidade do negócio.</li><li><Check/>Um sistema para organizar agenda, clientes e pedidos em um só lugar.</li></ul></article></div></div></section>
      <section className="section services-section" id="servicos"><div className="container"><div className="section-heading"><span className="eyebrow">O QUE POSSO FAZER POR VOCÊ</span><h2>Três formas de trazer mais<br className="desktop-break"/> resultado para o seu negócio</h2></div><div className="services-grid">{[
        { icon: Globe, number: "01", title: "Site ou página que vende", text: "Um endereço profissional que apresenta o seu negócio, seus serviços e facilita o contato com seus clientes pelo WhatsApp.", tag: "PRESENÇA DIGITAL" },
        { icon: MessageSquare, number: "02", title: "Agente no WhatsApp", text: "Uma solução que pode ajudar no atendimento, responder dúvidas frequentes e encaminhar clientes de acordo com as necessidades do seu negócio.", tag: "INTELIGÊNCIA ARTIFICIAL" },
        { icon: Code2, number: "03", title: "Sistema sob medida", text: "Uma solução para organizar agenda, cadastros e informações do seu negócio em um só lugar, de acordo com as suas necessidades.", tag: "MAIS ORGANIZAÇÃO" },
      ].map(service => <article className="service-card" key={service.number}><div className="service-top"><span className="service-icon"><service.icon size={25}/></span><span className="service-number">{service.number}</span></div><h3>{service.title}</h3><p>{service.text}</p><div className="service-bottom"><span>{service.tag}</span><ArrowUpRight size={19}/></div></article>)}</div></div></section>
      <section className="section process-section" id="como-funciona"><div className="container"><div className="section-heading"><span className="eyebrow">COMO FUNCIONA</span><h2>Simples, do primeiro<br className="desktop-break"/> contato até a entrega</h2></div><div className="process-grid">{[
        { title: "Você me chama no WhatsApp", text: "Conversamos sobre o seu negócio e suas necessidades." },
        { title: "Eu monto a proposta", text: "Apresento uma solução para o seu momento e conversamos sobre valores e prazos." },
        { title: "Entrego e acompanho", text: "O projeto é colocado no ar, com acompanhamento conforme o combinado." },
      ].map((step, index) => <article className="process-step" key={step.title}><span className="step-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></div></section>
      <section className="section about-section" id="quem-sou"><div className="container about-grid"><div className="about-visual"><img className="portrait" src={portrait.url} alt="Vitória Freitas Benetoli" loading="lazy"/><div className="portrait-shade"/><div className="visual-corner"/><span className="visual-label">PESSOAS ANTES DA TECNOLOGIA</span><div className="visual-signature"><span>Vitória Benetoli</span><p>Tecnologia com propósito.</p></div><Code2 className="visual-code" size={30}/></div><div className="about-copy"><span className="eyebrow">QUEM ESTÁ POR TRÁS</span><h2>Sou a Vitória<br/>Freitas Benetoli</h2><p>Comecei a trabalhar com tecnologia por um motivo simples: ajudar donos de negócios a vender mais e perder menos tempo com tarefas manuais. Não gosto de complicar.</p><p>Meu trabalho é resolver um problema concreto do seu negócio e deixar a parte técnica comigo. Se você topar, o primeiro passo é uma conversa rápida no WhatsApp, sem compromisso.</p><a className="button" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsApp/>Conversar comigo<ArrowUpRight size={17}/></a></div></div></section>
      <section className="final-section"><div className="container"><div className="final-card"><span className="eyebrow">O PRÓXIMO PASSO É UMA CONVERSA</span><h2>Vamos conversar sobre como a tecnologia pode ajudar o seu negócio?</h2><p>Me chame no WhatsApp para conversarmos sobre suas ideias e necessidades. O primeiro contato é sem compromisso.</p><a className="button" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsApp/>Conversar no WhatsApp<ArrowUpRight size={17}/></a><span className="final-note">Sem complicação. De pessoa para pessoa.</span></div></div></section>
    </main>
    <footer className="site-footer"><div className="container"><div className="footer-main"><div><a className="wordmark" href="#inicio">Vitória<span>.</span></a><p>Sites, sistemas e agentes de IA.<br/>Tecnologia que trabalha pelo seu negócio.</p></div><div className="footer-contact"><span className="footer-label">VAMOS CONVERSAR</span><a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsApp size={17}/>WhatsApp<ArrowUpRight size={14}/></a><a href="mailto:vitoriabenetoli16@gmail.com"><Mail size={17}/>E-mail<ArrowUpRight size={14}/></a></div><div className="footer-location"><span className="footer-label">POR AQUI</span><p><MapPin size={17}/>Campinas e região</p><span>Conexões reais. Soluções digitais.</span></div></div><div className="footer-bottom"><span>© 2026 Vitória Benetoli. Todos os direitos reservados.</span><span>Feito com propósito <Code2 size={14}/></span></div></div></footer>
    <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Abrir contato pelo WhatsApp"><WhatsApp size={27}/></a>
  </>;
}
