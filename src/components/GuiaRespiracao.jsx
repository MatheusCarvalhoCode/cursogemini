import React, { useState, useEffect } from 'react';
import { Play, Square, Wind } from 'lucide-react';

export default function GuiaRespiracao() {
  const [estaAtivo, setEstaAtivo] = useState(false);
  const [fase, setFase] = useState('Pronto'); // 'Pronto', 'Inspire', 'Segure', 'Expire'
  const [segundos, setSegundos] = useState(4);

  useEffect(() => {
    let cronometro = null;

    if (estaAtivo) {
      cronometro = setInterval(() => {
        setSegundos((segundosAtuais) => {
          if (segundosAtuais === 1) {
            // Transição de fase
            setFase((faseAtual) => {
              switch (faseAtual) {
                case 'Inspire':
                  return 'Segure';
                case 'Segure':
                  return 'Expire';
                case 'Expire':
                default:
                  return 'Inspire';
              }
            });
            return 4; // Reinicia a contagem para 4 segundos
          }
          return segundosAtuais - 1;
        });
      }, 1000);
    } else {
      clearInterval(cronometro);
    }

    return () => clearInterval(cronometro);
  }, [estaAtivo]);

  const iniciarExercicio = () => {
    setEstaAtivo(true);
    setFase('Inspire');
    setSegundos(4);
  };

  const pararExercicio = () => {
    setEstaAtivo(false);
    setFase('Pronto');
    setSegundos(4);
  };

  // Define a instrução com base na fase atual
  const obterMensagemDaFase = () => {
    switch (fase) {
      case 'Inspire':
        return 'Puxe o ar profundamente pelo nariz...';
      case 'Segure':
        return 'Mantenha os pulmões cheios e relaxe...';
      case 'Expire':
        return 'Solte o ar suavemente pela boca...';
      case 'Pronto':
      default:
        return 'Tire um momento para você. Clique para começar.';
    }
  };

  // Cores dinâmicas para o círculo
  const obterEstiloCirculo = () => {
    if (!estaAtivo) return {};
    
    // Animação sincronizada via CSS para respiração guiada
    return {
      animation: 'respirar-animacao 12s infinite ease-in-out',
      backgroundColor: fase === 'Inspire' ? 'rgba(76, 124, 93, 0.2)' : 
                       fase === 'Segure' ? 'rgba(90, 130, 133, 0.2)' : 
                       'rgba(206, 106, 106, 0.15)',
      borderColor: fase === 'Inspire' ? 'var(--cor-primaria)' : 
                   fase === 'Segure' ? 'var(--cor-secundaria)' : 
                   'var(--cor-alerta)'
    };
  };

  return (
    <div style={estilos.containerCard} className="card-premium">
      <div style={estilos.cabecalho}>
        <Wind className="animar-flutuar" style={{ color: 'var(--cor-primaria)' }} size={28} />
        <h3 style={estilos.titulo}>Guia de Respiração Consciente</h3>
      </div>
      
      <p style={estilos.descricao}>
        Se você está se sentindo ansioso, tenso ou sobrecarregado, faça este exercício simples de respiração profunda por alguns instantes.
      </p>

      <div style={estilos.areaExercicio}>
        <div 
          style={{ ...estilos.circuloRespiracao, ...obterEstiloCirculo() }}
        >
          {estaAtivo ? (
            <div style={estilos.conteudoCirculo}>
              <span style={estilos.faseTexto}>{fase}</span>
              <span style={estilos.contador}>{segundos}s</span>
            </div>
          ) : (
            <Wind size={40} style={{ color: 'var(--cor-primaria)', opacity: 0.5 }} />
          )}
        </div>

        <p style={estilos.instrucaoTexto}>{obterMensagemDaFase()}</p>

        <div style={estilos.controles}>
          {!estaAtivo ? (
            <button onClick={iniciarExercicio} className="botao botao-primario">
              <Play size={18} /> Iniciar Respiração
            </button>
          ) : (
            <button onClick={pararExercicio} className="botao botao-secundario">
              <Square size={18} /> Interromper
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const estilos = {
  containerCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    maxWidth: '480px',
    margin: '0 auto',
    textAlign: 'center',
    background: 'rgba(255, 255, 255, 0.85)',
    backdropFilter: 'blur(10px)',
  },
  cabecalho: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
  },
  titulo: {
    fontSize: '1.4rem',
    fontWeight: '700',
  },
  descricao: {
    color: 'var(--cor-texto-suave)',
    fontSize: '0.95rem',
  },
  areaExercicio: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '24px',
    margin: '16px 0',
  },
  circuloRespiracao: {
    width: '180px',
    height: '180px',
    borderRadius: '50%',
    borderWidth: '3px',
    borderStyle: 'solid',
    borderColor: 'var(--cor-primaria-suave)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.5s ease',
    backgroundColor: 'var(--cor-primaria-suave)',
  },
  conteudoCirculo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  faseTexto: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: 'var(--cor-texto-escuro)',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  contador: {
    fontSize: '1.8rem',
    fontWeight: '300',
    color: 'var(--cor-texto-escuro)',
    marginTop: '4px',
  },
  instrucaoTexto: {
    fontSize: '1.05rem',
    fontWeight: '500',
    color: 'var(--cor-texto-escuro)',
    minHeight: '48px',
    maxWidth: '320px',
  },
  controles: {
    marginTop: '8px',
  }
};
