import React, { useState } from 'react';
import { 
  Heart, 
  PhoneCall, 
  Smile, 
  ShieldCheck, 
  Users, 
  MessageSquare, 
  HelpCircle,
  Menu,
  X,
  ArrowRight
} from 'lucide-react';
import GuiaRespiracao from './components/GuiaRespiracao';
import FormularioAcolhimento from './components/FormularioAcolhimento';

export default function App() {
  const [menuAberto, setMenuAberto] = useState(false);

  const alternarMenu = () => {
    setMenuAberto(!menuAberto);
  };

  const recursosDeApoio = [
    {
      icone: <Smile size={32} style={{ color: 'var(--cor-primaria)' }} />,
      titulo: 'Sessões de Acolhimento',
      descricao: 'Conectamos você a psicólogos voluntários prontos para ouvir e apoiar sem julgamentos.'
    },
    {
      icone: <Users size={32} style={{ color: 'var(--cor-primaria)' }} />,
      titulo: 'Grupos de Partilha',
      descricao: 'Encontros online seguros para conversar com pessoas que passam por situações parecidas.'
    },
    {
      icone: <MessageSquare size={32} style={{ color: 'var(--cor-primaria)' }} />,
      titulo: 'Chat de Apoio Rápido',
      descricao: 'Um espaço de chat em tempo real para quando você só precisa conversar com alguém.'
    },
    {
      icone: <ShieldCheck size={32} style={{ color: 'var(--cor-primaria)' }} />,
      titulo: 'Conteúdos de Autocuidado',
      descricao: 'Guia de exercícios mentais, diários e meditação guiada para gerenciar a ansiedade no dia a dia.'
    }
  ];

  const perguntasFrequentes = [
    {
      pergunta: 'Os meus relatos são realmente confidenciais?',
      resposta: 'Sim, absolutamente. Se você escolher o anonimato, nenhuma informação de identificação pessoal será armazenada ou compartilhada. Seus desabafos são lidos exclusivamente por nossa equipe de apoio credenciada com o único objetivo de ajudar.'
    },
    {
      pergunta: 'Como funciona o atendimento após eu enviar o formulário?',
      resposta: 'Se você optar por se identificar e deixar contatos, um de nossos psicólogos voluntários entrará em contato via e-mail ou WhatsApp dentro de 24 a 48 horas para agendar uma conversa inicial de acolhimento gratuita.'
    },
    {
      pergunta: 'Este portal substitui uma terapia médica formal?',
      resposta: 'Não. Nosso portal oferece apoio emocional primário, escuta atenta e orientação. Recomendamos fortemente a busca por acompanhamento psiquiátrico ou psicológico de longo prazo para um tratamento completo.'
    }
  ];

  return (
    <div style={estilos.appWrapper}>
      {/* Barra de Navegação */}
      <header style={estilos.cabecalhoNav}>
        <div className="container" style={estilos.navContainer}>
          <div style={estilos.logoArea}>
            <Heart size={24} style={{ color: 'var(--cor-primaria)', fill: 'var(--cor-primaria)' }} />
            <span style={estilos.logoTexto}>Deep Breath</span>
          </div>

          <nav style={estilos.navDesktop}>
            <a href="#inicio" style={estilos.linkNav}>Início</a>
            <a href="#respiracao" style={estilos.linkNav}>Respire</a>
            <a href="#como-ajudamos" style={estilos.linkNav}>Como Ajudamos</a>
            <a href="#acolhimento" style={estilos.linkNav}>Desabafar</a>
            <a href="#faq" style={estilos.linkNav}>Dúvidas</a>
            <a href="#urgente" className="botao botao-urgencia" style={{ marginLeft: '12px' }}>
              <PhoneCall size={16} /> Ajuda Urgente
            </a>
          </nav>

          <button onClick={alternarMenu} style={estilos.botaoMenuMobile}>
            {menuAberto ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menu Mobile */}
        {menuAberto && (
          <div style={estilos.menuMobile}>
            <a href="#inicio" onClick={alternarMenu} style={estilos.linkNavMobile}>Início</a>
            <a href="#respiracao" onClick={alternarMenu} style={estilos.linkNavMobile}>Respire</a>
            <a href="#como-ajudamos" onClick={alternarMenu} style={estilos.linkNavMobile}>Como Ajudamos</a>
            <a href="#acolhimento" onClick={alternarMenu} style={estilos.linkNavMobile}>Desabafar</a>
            <a href="#faq" onClick={alternarMenu} style={estilos.linkNavMobile}>Dúvidas</a>
            <a href="#urgente" onClick={alternarMenu} className="botao botao-urgencia" style={estilos.botaoMobileUrgente}>
              <PhoneCall size={16} /> Ajuda Urgente
            </a>
          </div>
        )}
      </header>

      {/* Seção Hero */}
      <section id="inicio" style={estilos.secaoHero} className="animar-entrada">
        <div className="container" style={estilos.heroContainer}>
          <div style={estilos.heroConteudo}>
            <div style={estilos.badge}>
              <Heart size={14} style={{ marginRight: '6px', color: 'var(--cor-primaria)' }} />
              Você está em um espaço seguro
            </div>
            <h1 style={estilos.heroTitulo}>
              Encontre paz, clareza e acolhimento para a sua mente
            </h1>
            <p style={estilos.heroSubtitulo}>
              Sentir-se sobrecarregado, triste ou ansioso faz parte da jornada humana. Você não precisa carregar esse peso sozinho. Oferecemos escuta atenta, ferramentas de alívio imediato e suporte psicológico voluntário.
            </p>
            <div style={estilos.botoesHero}>
              <a href="#acolhimento" className="botao botao-primario">
                Pedir Ajuda Agora <ArrowRight size={18} />
              </a>
              <a href="#respiracao" className="botao botao-secundario">
                Exercício de Respiração
              </a>
            </div>
          </div>
          <div style={estilos.heroVisualCard} className="animar-flutuar">
            <div style={estilos.circuloDecorativo1} />
            <div style={estilos.circuloDecorativo2} />
            <div style={estilos.conteudoDecorativo}>
              <Smile size={64} style={{ color: 'var(--cor-primaria)', marginBottom: '16px' }} />
              <p style={{ fontWeight: '600', fontSize: '1.2rem', marginBottom: '8px' }}>Dê o primeiro passo</p>
              <p style={{ color: 'var(--cor-texto-suave)', fontSize: '0.9rem' }}>Falar sobre nossas dores é o início da cura emocional.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Respiração Guiada */}
      <section id="respiracao" style={estilos.secaoRespiracao} className="secao">
        <div className="container">
          <div style={estilos.tituloCentralizado}>
            <span style={estilos.subtituloSecao}>Alívio Imediato</span>
            <h2 style={estilos.tituloSecao}>Acalme seus pensamentos</h2>
            <p style={estilos.descricaoSecao}>
              Quando a ansiedade bater forte, foque no momento presente. Experimente o nosso guia de respiração profunda abaixo por alguns ciclos completos.
            </p>
          </div>
          <GuiaRespiracao />
        </div>
      </section>

      {/* Seção de Como Ajudamos */}
      <section id="como-ajudamos" style={estilos.secaoComoAjudamos} className="secao">
        <div className="container">
          <div style={estilos.tituloCentralizado}>
            <span style={estilos.subtituloSecao}>Apoio e Cuidado</span>
            <h2 style={estilos.tituloSecao}>Como podemos te apoiar?</h2>
            <p style={estilos.descricaoSecao}>
              Oferecemos múltiplas frentes de auxílio voluntário e recursos para ajudar você a restabelecer sua estabilidade psicológica.
            </p>
          </div>
          
          <div style={estilos.gradeRecursos}>
            {recursosDeApoio.map((recurso, indice) => (
              <div key={indice} className="card-premium" style={estilos.cardRecurso}>
                <div style={estilos.cardIcone}>{recurso.icone}</div>
                <h4 style={estilos.cardTitulo}>{recurso.titulo}</h4>
                <p style={estilos.cardDescricao}>{recurso.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção de Formulário de Acolhimento */}
      <section id="acolhimento" style={estilos.secaoAcolhimento} className="secao">
        <div className="container">
          <div style={estilos.tituloCentralizado}>
            <span style={estilos.subtituloSecao}>Seu Espaço</span>
            <h2 style={estilos.tituloSecao}>Conte sua história</h2>
            <p style={estilos.descricaoSecao}>
              Deixe seu relato e sentimentos. Fale sobre o que te aflige. Nossa equipe analisará e oferecerá suporte especializado.
            </p>
          </div>
          <FormularioAcolhimento />
        </div>
      </section>

      {/* Seção FAQ */}
      <section id="faq" style={estilos.secaoFaq} className="secao">
        <div className="container" style={estilos.faqContainer}>
          <div style={{ flex: 1 }}>
            <span style={estilos.subtituloSecao}>Perguntas Frequentes</span>
            <h2 style={{ ...estilos.tituloSecao, textAlign: 'left', marginBottom: '20px' }}>Dúvidas sobre o acolhimento</h2>
            <p style={{ color: 'var(--cor-texto-suave)', fontSize: '0.95rem' }}>
              Tem dúvidas sobre como funciona a nossa rede de suporte psicológico? Veja as respostas para as perguntas mais comuns.
            </p>
          </div>
          
          <div style={estilos.listaFaq}>
            {perguntasFrequentes.map((item, indice) => (
              <div key={indice} style={estilos.itemFaq}>
                <div style={estilos.perguntaFaq}>
                  <HelpCircle size={20} style={{ color: 'var(--cor-primaria)', flexShrink: 0 }} />
                  <h4 style={{ fontSize: '1.05rem', fontWeight: '600' }}>{item.pergunta}</h4>
                </div>
                <p style={estilos.respostaFaq}>{item.resposta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção de Ajuda Urgente */}
      <section id="urgente" style={estilos.secaoUrgente} className="secao">
        <div className="container" style={estilos.urgenteContainer}>
          <div style={estilos.cardUrgente}>
            <div style={estilos.urgenteIcone}>
              <PhoneCall size={36} />
            </div>
            <h2 style={estilos.urgenteTitulo}>Precisa de ajuda imediata?</h2>
            <p style={estilos.urgenteTexto}>
              Se você ou alguém que você conhece está passando por uma crise grave e cogitando automutilação ou suicídio, ligue imediatamente para o <strong>CVV (Centro de Valorização da Vida)</strong> pelo número <strong>188</strong>. O atendimento é gratuito, confidencial e funciona 24 horas por dia.
            </p>
            <div style={estilos.botoesUrgentes}>
              <a href="tel:188" className="botao botao-urgencia" style={{ padding: '16px 36px', fontSize: '1.1rem' }}>
                Ligar 188 (CVV)
              </a>
              <a href="https://www.cvv.org.br" target="_blank" rel="noopener noreferrer" className="botao botao-secundario" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}>
                Chat Online do CVV
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Rodapé */}
      <footer style={estilos.rodape}>
        <div className="container" style={estilos.rodapeContainer}>
          <div style={estilos.rodapeEsquerda}>
            <div style={estilos.logoArea}>
              <Heart size={20} style={{ color: 'var(--cor-primaria)', fill: 'var(--cor-primaria)' }} />
              <span style={estilos.logoTexto}>Deep Breath</span>
            </div>
            <p style={estilos.rodapeDescricao}>
              Promovendo saúde mental, apoio emocional e acolhimento seguro.
            </p>
          </div>
          <div style={estilos.rodapeDireitos}>
            <p>&copy; {new Date().getFullYear()} Deep Breath. Desenvolvido com carinho para apoio à saúde mental.</p>
            <p style={{ fontSize: '0.8rem', marginTop: '4px', color: 'var(--cor-texto-suave)' }}>
              Este site é uma plataforma de caráter informativo e de acolhimento emocional básico.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const estilos = {
  appWrapper: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  cabecalhoNav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(251, 250, 247, 0.85)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--cor-borda)',
    padding: '16px 0',
  },
  navContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoArea: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  logoTexto: {
    fontFamily: 'var(--fonte-cabecalho)',
    fontSize: '1.35rem',
    fontWeight: '800',
    color: 'var(--cor-texto-escuro)',
    letterSpacing: '-0.5px',
  },
  navDesktop: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
  },
  linkNav: {
    textDecoration: 'none',
    color: 'var(--cor-texto-suave)',
    fontSize: '0.95rem',
    fontWeight: '500',
    transition: 'var(--transicao-suave)',
  },
  botaoMenuMobile: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: 'var(--cor-texto-escuro)',
    cursor: 'pointer',
  },
  menuMobile: {
    position: 'absolute',
    top: '100%',
    left: 0,
    width: '100%',
    background: 'var(--cor-fundo)',
    borderBottom: '1px solid var(--cor-borda)',
    display: 'flex',
    flexDirection: 'column',
    padding: '24px',
    gap: '16px',
    boxShadow: 'var(--sombra-suave)',
  },
  linkNavMobile: {
    textDecoration: 'none',
    color: 'var(--cor-texto-escuro)',
    fontSize: '1.1rem',
    fontWeight: '600',
    padding: '8px 0',
  },
  botaoMobileUrgente: {
    width: '100%',
    marginTop: '8px',
  },
  secaoHero: {
    padding: '100px 0 60px 0',
    background: 'radial-gradient(circle at 80% 20%, rgba(76, 124, 93, 0.08) 0%, rgba(251, 250, 247, 0) 60%)',
  },
  heroContainer: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 0.8fr',
    gap: '48px',
    alignItems: 'center',
  },
  heroConteudo: {
    textAlign: 'left',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '6px 16px',
    borderRadius: '100px',
    background: 'var(--cor-primaria-suave)',
    color: 'var(--cor-primaria)',
    fontSize: '0.85rem',
    fontWeight: '600',
    marginBottom: '20px',
    border: '1px solid var(--cor-borda)',
  },
  heroTitulo: {
    fontSize: '3rem',
    lineHeight: '1.2',
    fontWeight: '800',
    marginBottom: '20px',
    letterSpacing: '-1px',
  },
  heroSubtitulo: {
    fontSize: '1.1rem',
    color: 'var(--cor-texto-suave)',
    marginBottom: '32px',
    lineHeight: '1.7',
  },
  botoesHero: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
  },
  heroVisualCard: {
    position: 'relative',
    height: '340px',
    borderRadius: '32px',
    background: 'var(--cor-primaria-suave)',
    border: '1px solid var(--cor-borda)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  conteudoDecorativo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    zIndex: 2,
    padding: '32px',
  },
  circuloDecorativo1: {
    position: 'absolute',
    top: '-40px',
    right: '-40px',
    width: '180px',
    height: '180px',
    borderRadius: '50%',
    background: 'rgba(76, 124, 93, 0.12)',
    filter: 'blur(20px)',
  },
  circuloDecorativo2: {
    position: 'absolute',
    bottom: '-30px',
    left: '-30px',
    width: '150px',
    height: '150px',
    borderRadius: '50%',
    background: 'rgba(90, 130, 133, 0.15)',
    filter: 'blur(20px)',
  },
  secaoRespiracao: {
    background: 'var(--cor-primaria-suave)',
    borderTop: '1px solid var(--cor-borda)',
    borderBottom: '1px solid var(--cor-borda)',
  },
  tituloCentralizado: {
    textAlign: 'center',
    maxWidth: '600px',
    margin: '0 auto 48px auto',
  },
  subtituloSecao: {
    display: 'block',
    fontSize: '0.9rem',
    fontWeight: '700',
    color: 'var(--cor-primaria)',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    marginBottom: '8px',
  },
  tituloSecao: {
    fontSize: '2.2rem',
    fontWeight: '800',
    marginBottom: '16px',
    letterSpacing: '-0.5px',
  },
  descricaoSecao: {
    color: 'var(--cor-texto-suave)',
    fontSize: '1rem',
  },
  secaoComoAjudamos: {
    background: 'var(--cor-fundo)',
  },
  gradeRecursos: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '24px',
  },
  cardRecurso: {
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  cardIcone: {
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    background: 'var(--cor-primaria-suave)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitulo: {
    fontSize: '1.25rem',
    fontWeight: '700',
  },
  cardDescricao: {
    color: 'var(--cor-texto-suave)',
    fontSize: '0.92rem',
    lineHeight: '1.6',
  },
  secaoAcolhimento: {
    background: 'linear-gradient(180deg, var(--cor-fundo) 0%, var(--cor-primaria-suave) 100%)',
    borderTop: '1px solid var(--cor-borda)',
  },
  secaoFaq: {
    background: 'var(--cor-fundo)',
    borderBottom: '1px solid var(--cor-borda)',
  },
  faqContainer: {
    display: 'grid',
    gridTemplateColumns: '0.8fr 1.2fr',
    gap: '48px',
  },
  listaFaq: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  itemFaq: {
    borderBottom: '1px solid var(--cor-borda)',
    paddingBottom: '20px',
  },
  perguntaFaq: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    marginBottom: '8px',
  },
  respostaFaq: {
    color: 'var(--cor-texto-suave)',
    fontSize: '0.95rem',
    paddingLeft: '32px',
    lineHeight: '1.6',
  },
  secaoUrgente: {
    background: 'var(--cor-texto-escuro)',
    color: '#fff',
    padding: '80px 0',
  },
  urgenteContainer: {
    maxWidth: '900px',
  },
  cardUrgente: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '24px',
  },
  urgenteIcone: {
    width: '72px',
    height: '72px',
    borderRadius: '50%',
    background: 'var(--cor-alerta)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    boxShadow: '0 0 30px rgba(206,106,106,0.4)',
  },
  urgenteTitulo: {
    color: '#fff',
    fontSize: '2.2rem',
    fontWeight: '800',
  },
  urgenteTexto: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: '1.05rem',
    lineHeight: '1.7',
    maxWidth: '700px',
  },
  botoesUrgentes: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: '8px',
  },
  rodape: {
    background: 'var(--cor-fundo)',
    borderTop: '1px solid var(--cor-borda)',
    padding: '48px 0',
  },
  rodapeContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
    alignItems: 'center',
    textAlign: 'center',
  },
  rodapeEsquerda: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
  },
  rodapeDescricao: {
    color: 'var(--cor-texto-suave)',
    fontSize: '0.9rem',
    maxWidth: '350px',
  },
  rodapeDireitos: {
    fontSize: '0.85rem',
    color: 'var(--cor-texto-suave)',
    borderTop: '1px solid var(--cor-borda)',
    paddingTop: '24px',
    width: '100%',
  }
};

// Responsividade simples com Media Queries injetados dinamicamente no componente se necessário
const folhaDeEstiloMidia = `
  @media (max-width: 900px) {
    div[style*="heroContainer"] {
      grid-template-columns: 1fr !important;
    }
    div[style*="heroVisualCard"] {
      display: none !important;
    }
    div[style*="faqContainer"] {
      grid-template-columns: 1fr !important;
    }
    nav[style*="navDesktop"] {
      display: none !important;
    }
    button[style*="botaoMenuMobile"] {
      display: block !important;
    }
    h1[style*="heroTitulo"] {
      font-size: 2.2rem !important;
    }
  }
`;

if (typeof document !== 'undefined') {
  const elementoStyle = document.createElement('style');
  elementoStyle.appendChild(document.createTextNode(folhaDeEstiloMidia));
  document.head.appendChild(elementoStyle);
}
