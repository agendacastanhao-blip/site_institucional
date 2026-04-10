import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Cpu, Globe, Users, Target, ShieldCheck, Zap } from 'lucide-react';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

function App() {
  return (
    <>
      <div className="bg-pattern"></div>
      
      {/* 1. HERO SECTION */}
      <section className="hero">
        <div className="hero-glow"></div>
        <div className="container relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.8 }}
            className="hero-logo-container"
          >
            <img src="/logo.jpg" alt="LSW Distribuidora" className="hero-logo" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            A Evolução do <span className="text-gradient-orange">Nosso Legado</span>
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Do Castanhão Atacadista à LSW Distribuidora. Uma nova marca corporativa
            desenhada para o amanhã, unindo três gerações, inteligência logística e inovação.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <a href="#historia" className="btn-primary">
              Conheça a História <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. ORIGIN SECTION */}
      <section id="historia">
        <div className="container">
          <FadeIn>
            <h2 className="section-title">Herança de Gerações e Sangue Inovador</h2>
            <p className="section-subtitle">A nossa história começou com a essência puramente familiar e o suor incansável do trabalho.</p>
          </FadeIn>
          
          <div className="timeline">
            <FadeIn delay={0.2}>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <h3 className="text-xl mb-2 text-white">A Fundação</h3>
                <p>Tudo se iniciou quando o patriarca <strong>Sr. Walter Castanha</strong> desbravou o mercado dando vida ao saudoso <strong>Supermercado Castanha</strong>. Com dedicação e humildade, formou o DNA inquebrável de uma empresa que sabia cuidar das pessoas.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.4}>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <h3 className="text-xl mb-2 text-white">A Evolução e Expansão</h3>
                <p>Pelas mãos de seus filhos, <strong>Walter Castanha Filho</strong> e <strong>Shirlei Castanha</strong>, essa formidável herança acompanhou a expansão dos negócios, ganhando o peso e robustez do <strong>Castanhão Atacadista</strong> — rompendo fronteiras regionais.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.6}>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <h3 className="text-xl mb-2 text-white">O Futuro Inovador</h3>
                <p>Hoje, sob a gestão da CEO <strong>Shirlei Castanha</strong>, injetou-se um espírito de inovação tecnológica. Unindo a experiência da segunda geração ao vigor de <strong>Leonardo Castanha</strong> (filho de Walter Filho), a família transformou seu legado em uma máquina corporativa pronta para o amanhã.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 3. TURNING POINT */}
      <section className="glass-panel" style={{ borderRadius: 0, borderLeft: 'none', borderRight: 'none' }}>
        <div className="container">
          <div className="grid-2">
            <FadeIn>
              <h2 className="text-4xl font-bold mb-6 text-white">O Ponto de Virada: <span className="text-gradient-orange">Por Que Mudar?</span></h2>
              <p className="mb-4">O mercado mudou. As plataformas evoluíram e a logística passou a exigir níveis globais de eficiência. O nome "Castanhão" possuía profunda ligação emocional, mas o termo "atacadista" e a imagem antiga traziam limitações para o novo estágio do B2B.</p>
              <p>Precisávamos de uma identidade que refletisse o tamanho das nossas ambições, irrefreável nacionalmente.</p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="card" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <QuoteIcon />
                <p className="text-lg italic mt-4 text-white">"Não estamos apenas mudando de nome ou de logotipo; estamos expandindo toda a nossa visão de negócios. A LSW Distribuidora carrega o calor humano do Castanhão, mas ganha corpo com inteligência logística e vanguarda corporativa."</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4. MEANING OF LSW */}
      <section>
        <div className="container">
          <FadeIn>
            <h2 className="section-title">O Que Significa LSW?</h2>
            <p className="section-subtitle">A assinatura de sucessivas gerações atuando estrategicamente em três pilares.</p>
          </FadeIn>
          
          <div className="grid-3">
            <FadeIn delay={0.2}>
              <div className="card">
                <div className="card-icon"><TrendingUp size={28} /></div>
                <h3 className="text-white"><span className="text-gradient-orange">L</span> de Liderança</h3>
                <p className="text-sm mb-3"><strong>(A energia de Leonardo)</strong></p>
                <p>A força da nova geração operando uma infraestrutura impecável, com logística conectada que visa exclusivamente a liderança do setor.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.4}>
              <div className="card">
                <div className="card-icon"><ShieldCheck size={28} /></div>
                <h3 className="text-white"><span className="text-gradient-orange">S</span> de Solidez</h3>
                <p className="text-sm mb-3"><strong>(A gestão de Shirlei)</strong></p>
                <p>A marca incontestável da CEO, combinando extrema segurança financeira e um pacote tecnológico rico de "soluções" de negócios.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.6}>
              <div className="card">
                <div className="card-icon"><Globe size={28} /></div>
                <h3 className="text-white"><span className="text-gradient-orange">W</span> de Worldwide</h3>
                <p className="text-sm mb-3"><strong>(Com Walter Filho)</strong></p>
                <p>O compromisso inegociável da geração expansiva com infraestrutura digital, plataformas web e uma expansão sem fronteiras.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 5. OBJECTIVES */}
      <section className="glass-panel" style={{ borderRadius: 0, borderLeft: 'none', borderRight: 'none' }}>
        <div className="container">
          <FadeIn>
            <h2 className="section-title">Nossos Objetivos e Impacto</h2>
          </FadeIn>
          <div className="grid-2 mt-12">
            <FadeIn delay={0.2}>
              <div className="flex gap-4 items-start mb-8">
                <div className="card-icon" style={{ marginBottom: 0, flexShrink: 0 }}><Cpu size={24} /></div>
                <div>
                  <h4 className="text-xl text-white mb-2">Modernização</h4>
                  <p className="text-gray-400">Incorporar novas tecnologias em todas as pontas da operação para facilitar compras e integração logística.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="card-icon" style={{ marginBottom: 0, flexShrink: 0 }}><Target size={24} /></div>
                <div>
                  <h4 className="text-xl text-white mb-2">Expansão Estratégica</h4>
                  <p className="text-gray-400">Ultrapassar fronteiras e levar nosso padrão de entrega a novos mercados sustentados por uma marca B2B forte.</p>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.4}>
              <div className="flex gap-4 items-start mb-8">
                <div className="card-icon" style={{ marginBottom: 0, flexShrink: 0 }}><Users size={24} /></div>
                <div>
                  <h4 className="text-xl text-white mb-2">Potencialização de Parceiros</h4>
                  <p className="text-gray-400">Relacionamentos fortalecidos com Vendedores, Clientes e Plataformas, oferecendo tecnologia e maior portfólio.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="card-icon" style={{ marginBottom: 0, flexShrink: 0 }}><Zap size={24} /></div>
                <div>
                  <h4 className="text-xl text-white mb-2">Legado de Excelência</h4>
                  <p className="text-gray-400">Fortalecer nossa cultura interna, projetando as carreiras de quem constrói o nosso sucesso diário.</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-4 text-white">Juntos, criamos o futuro.</h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              O Castanhão Atacadista sedimentou nosso caminho. A LSW Distribuidora é o motor que construirá as parcerias duradouras do amanhã.
            </p>
            <h3 className="text-2xl text-gradient-orange">Bem-vindos à LSW Distribuidora.</h3>
          </FadeIn>
        </div>
      </footer>
    </>
  );
}

const QuoteIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5 }}>
    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"></path>
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"></path>
  </svg>
);

export default App;
