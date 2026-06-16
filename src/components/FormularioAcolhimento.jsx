import React, { useState } from 'react';
import { Heart, Send, CheckCircle, ShieldAlert } from 'lucide-react';

export default function FormularioAcolhimento() {
  const [dadosFormulario, setDadosFormulario] = useState({
    nome: '',
    email: '',
    whatsapp: '',
    relato: '',
    sentimento: '',
    eAnonimo: false,
    termoAceito: false
  });

  const [erros, setErros] = useState({});
  const [estaCarregando, setEstaCarregando] = useState(false);
  const [foiEnviado, setFoiEnviado] = useState(false);

  const sentimentosDisponiveis = [
    { valor: 'ansioso', rotulo: 'Ansiedade / Agitação' },
    { valor: 'triste', rotulo: 'Tristeza / Desânimo' },
    { valor: 'sobrecarregado', rotulo: 'Estresse / Sobrecarga' },
    { valor: 'solitario', rotulo: 'Solidão / Isolamento' },
    { valor: 'outro', rotulo: 'Outro sentimento' }
  ];

  const lidarComMudanca = (evento) => {
    const { name, value, type, checked } = evento.target;
    setDadosFormulario((dadosAnteriores) => ({
      ...dadosAnteriores,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Limpa erro específico ao digitar
    if (erros[name]) {
      setErros((errosAnteriores) => ({
        ...errosAnteriores,
        [name]: ''
      }));
    }
  };

  const validarFormulario = () => {
    const novosErros = {};
    
    if (!dadosFormulario.eAnonimo && !dadosFormulario.nome.trim()) {
      novosErros.nome = 'Por favor, informe seu nome ou marque a opção de anonimato.';
    }

    if (!dadosFormulario.relato.trim()) {
      novosErros.relato = 'Por favor, compartilhe um pouco sobre a sua situação atual.';
    } else if (dadosFormulario.relato.trim().length < 10) {
      novosErros.relato = 'Seu relato é muito curto. Tente descrever um pouco mais para podermos ajudar.';
    }

    if (!dadosFormulario.sentimento) {
      novosErros.sentimento = 'Por favor, selecione como você está se sentindo hoje.';
    }

    if (!dadosFormulario.termoAceito) {
      novosErros.termoAceito = 'Você precisa aceitar os termos de confidencialidade.';
    }

    // Se não for anônimo, exige pelo menos uma forma de contato
    if (!dadosFormulario.eAnonimo && !dadosFormulario.email.trim() && !dadosFormulario.whatsapp.trim()) {
      novosErros.contato = 'Informe um e-mail ou WhatsApp para que nossa equipe de apoio possa entrar em contato.';
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const enviarFormulario = (evento) => {
    evento.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    setEstaCarregando(true);

    // Simulação de integração de serviço/envio para banco ou e-mail seguro
    setTimeout(() => {
      setEstaCarregando(false);
      setFoiEnviado(true);
      // Aqui integraria com Firebase, Supabase, SendGrid, etc.
      console.log('Dados de acolhimento enviados com segurança:', {
        ...dadosFormulario,
        nome: dadosFormulario.eAnonimo ? 'Anônimo' : dadosFormulario.nome,
        dataEnvio: new Date().toISOString()
      });
    }, 1500);
  };

  if (foiEnviado) {
    return (
      <div style={estilos.sucessoContainer} className="card-premium animar-entrada">
        <CheckCircle size={64} style={{ color: 'var(--cor-primaria)', marginBottom: '16px' }} />
        <h3 style={estilos.sucessoTitulo}>Obrigado por compartilhar</h3>
        <p style={estilos.sucessoTexto}>
          Seu relato foi recebido com total confidencialidade e segurança. 
          {dadosFormulario.eAnonimo ? (
            ' Como você escolheu o anonimato, seu relato nos ajuda a entender as necessidades da comunidade e preparar recursos públicos de auxílio. Sinta-se abraçado(a).'
          ) : (
            ' Nossa equipe de apoio emocional voluntária analisará seu relato com carinho e entrará em contato em breve através dos dados informados. Fique atento(a) ao seu e-mail ou WhatsApp.'
          )}
        </p>
        <button 
          onClick={() => {
            setFoiEnviado(false);
            setDadosFormulario({
              nome: '',
              email: '',
              whatsapp: '',
              relato: '',
              sentimento: '',
              eAnonimo: false,
              termoAceito: false
            });
          }}
          className="botao botao-secundario"
          style={{ marginTop: '16px' }}
        >
          Enviar outro relato
        </button>
      </div>
    );
  }

  return (
    <div style={estilos.containerCard} className="card-premium">
      <div style={estilos.cabecalho}>
        <Heart size={28} style={{ color: 'var(--cor-alerta)', fill: 'var(--cor-alerta)' }} />
        <h3 style={estilos.titulo}>Espaço de Acolhimento</h3>
      </div>
      
      <p style={estilos.descricao}>
        Use este formulário seguro para desabafar. Você pode escolher falar anonimamente se preferir. Nós ouvimos você.
      </p>

      <form onSubmit={enviarFormulario} style={estilos.formulario}>
        
        {/* Escolha de Anonimato */}
        <div style={estilos.campoCheckbox}>
          <label style={estilos.labelFoco}>
            <input
              type="checkbox"
              name="eAnonimo"
              checked={dadosFormulario.eAnonimo}
              onChange={lidarComMudanca}
              style={estilos.checkbox}
            />
            Quero enviar este desabafo de forma totalmente anônima
          </label>
        </div>

        {/* Nome (Oculto se Anônimo) */}
        {!dadosFormulario.eAnonimo && (
          <div style={estilos.campo}>
            <label htmlFor="nome" style={estilos.label}>Seu nome *</label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={dadosFormulario.nome}
              onChange={lidarComMudanca}
              placeholder="Como prefere ser chamado(a)?"
              style={{
                ...estilos.inputText,
                borderColor: erros.nome ? 'var(--cor-alerta)' : 'var(--cor-borda)'
              }}
            />
            {erros.nome && <span style={estilos.erroTexto}>{erros.nome}</span>}
          </div>
        )}

        {/* Contatos (Oculto se Anônimo) */}
        {!dadosFormulario.eAnonimo && (
          <div style={estilos.linhaCampos}>
            <div style={{ ...estilos.campo, flex: 1 }}>
              <label htmlFor="email" style={estilos.label}>E-mail</label>
              <input
                type="email"
                id="email"
                name="email"
                value={dadosFormulario.email}
                onChange={lidarComMudanca}
                placeholder="seuemail@exemplo.com"
                style={{
                  ...estilos.inputText,
                  borderColor: erros.contato ? 'var(--cor-alerta)' : 'var(--cor-borda)'
                }}
              />
            </div>
            <div style={{ ...estilos.campo, flex: 1 }}>
              <label htmlFor="whatsapp" style={estilos.label}>WhatsApp / Telefone</label>
              <input
                type="tel"
                id="whatsapp"
                name="whatsapp"
                value={dadosFormulario.whatsapp}
                onChange={lidarComMudanca}
                placeholder="(00) 99999-9999"
                style={{
                  ...estilos.inputText,
                  borderColor: erros.contato ? 'var(--cor-alerta)' : 'var(--cor-borda)'
                }}
              />
            </div>
          </div>
        )}
        {!dadosFormulario.eAnonimo && erros.contato && (
          <span style={{ ...estilos.erroTexto, marginTop: '-8px' }}>{erros.contato}</span>
        )}

        {/* Como está se sentindo */}
        <div style={estilos.campo}>
          <label htmlFor="sentimento" style={estilos.label}>Como você está se sentindo hoje? *</label>
          <select
            id="sentimento"
            name="sentimento"
            value={dadosFormulario.sentimento}
            onChange={lidarComMudanca}
            style={{
              ...estilos.select,
              borderColor: erros.sentimento ? 'var(--cor-alerta)' : 'var(--cor-borda)'
            }}
          >
            <option value="">Selecione uma opção...</option>
            {sentimentosDisponiveis.map((sent) => (
              <option key={sent.valor} value={sent.valor}>
                {sent.rotulo}
              </option>
            ))}
          </select>
          {erros.sentimento && <span style={estilos.erroTexto}>{erros.sentimento}</span>}
        </div>

        {/* Relato / Situação */}
        <div style={estilos.campo}>
          <label htmlFor="relato" style={estilos.label}>Conte-nos mais sobre a sua situação *</label>
          <textarea
            id="relato"
            name="relato"
            value={dadosFormulario.relato}
            onChange={lidarComMudanca}
            placeholder="Sinta-se livre para desabafar. Escreva tudo o que está no seu coração. Nosso ambiente é seguro..."
            rows={5}
            style={{
              ...estilos.textarea,
              borderColor: erros.relato ? 'var(--cor-alerta)' : 'var(--cor-borda)'
            }}
          />
          {erros.relato && <span style={estilos.erroTexto}>{erros.relato}</span>}
        </div>

        {/* Termos e privacidade */}
        <div style={estilos.campoCheckbox}>
          <label style={estilos.labelFoco}>
            <input
              type="checkbox"
              name="termoAceito"
              checked={dadosFormulario.termoAceito}
              onChange={lidarComMudanca}
              style={estilos.checkbox}
            />
            Compreendo que este canal é de suporte e acolhimento confidencial. *
          </label>
          {erros.termoAceito && <span style={{ ...estilos.erroTexto, display: 'block', marginTop: '4px' }}>{erros.termoAceito}</span>}
        </div>

        {/* Informativo de Emergência */}
        <div style={estilos.alertaPrivacidade}>
          <ShieldAlert size={20} style={{ color: 'var(--cor-secundaria)', flexShrink: 0 }} />
          <p style={estilos.alertaTexto}>
            Se você estiver em risco imediato de se machucar, por favor ligue diretamente para o <strong>CVV (188)</strong> para obter ajuda gratuita 24h.
          </p>
        </div>

        {/* Botão de Enviar */}
        <button 
          type="submit" 
          className="botao botao-primario" 
          disabled={estaCarregando}
          style={{ width: '100%', marginTop: '8px' }}
        >
          {estaCarregando ? 'Enviando com segurança...' : (
            <>
              <Send size={18} /> Enviar Desabafo / Solicitar Apoio
            </>
          )}
        </button>

      </form>
    </div>
  );
}

const estilos = {
  containerCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    maxWidth: '640px',
    margin: '0 auto',
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(10px)',
  },
  cabecalho: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
  },
  titulo: {
    fontSize: '1.6rem',
    fontWeight: '700',
  },
  descricao: {
    textAlign: 'center',
    color: 'var(--cor-texto-suave)',
    fontSize: '0.95rem',
  },
  formulario: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  campo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    textAlign: 'left',
  },
  linhaCampos: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
  },
  label: {
    fontSize: '0.9rem',
    fontWeight: '600',
    color: 'var(--cor-texto-escuro)',
  },
  inputText: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    border: '1px solid var(--cor-borda)',
    fontSize: '0.95rem',
    fontFamily: 'var(--fonte-corpo)',
    color: 'var(--cor-texto-escuro)',
    outline: 'none',
    transition: 'var(--transicao-suave)',
    backgroundColor: '#fff',
  },
  select: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    border: '1px solid var(--cor-borda)',
    fontSize: '0.95rem',
    fontFamily: 'var(--fonte-corpo)',
    color: 'var(--cor-texto-escuro)',
    outline: 'none',
    transition: 'var(--transicao-suave)',
    backgroundColor: '#fff',
    cursor: 'pointer',
  },
  textarea: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    border: '1px solid var(--cor-borda)',
    fontSize: '0.95rem',
    fontFamily: 'var(--fonte-corpo)',
    color: 'var(--cor-texto-escuro)',
    outline: 'none',
    transition: 'var(--transicao-suave)',
    backgroundColor: '#fff',
    resize: 'vertical',
  },
  campoCheckbox: {
    textAlign: 'left',
  },
  labelFoco: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    fontSize: '0.9rem',
    color: 'var(--cor-texto-suave)',
    cursor: 'pointer',
    userSelect: 'none',
  },
  checkbox: {
    marginTop: '3px',
    accentColor: 'var(--cor-primaria)',
    cursor: 'pointer',
  },
  erroTexto: {
    fontSize: '0.85rem',
    color: 'var(--cor-alerta)',
    textAlign: 'left',
    fontWeight: '500',
  },
  alertaPrivacidade: {
    display: 'flex',
    gap: '12px',
    padding: '16px',
    borderRadius: '16px',
    background: 'var(--cor-primaria-suave)',
    border: '1px solid var(--cor-borda)',
    alignItems: 'center',
    textAlign: 'left',
  },
  alertaTexto: {
    fontSize: '0.85rem',
    color: 'var(--cor-texto-suave)',
    margin: 0,
    lineHeight: '1.4',
  },
  sucessoContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '48px 32px',
    textAlign: 'center',
    maxWidth: '640px',
    margin: '0 auto',
    background: 'rgba(255, 255, 255, 0.95)',
  },
  sucessoTitulo: {
    fontSize: '1.75rem',
    fontWeight: '700',
    color: 'var(--cor-texto-escuro)',
    marginBottom: '12px',
  },
  sucessoTexto: {
    color: 'var(--cor-texto-suave)',
    fontSize: '1rem',
    lineHeight: '1.6',
    maxWidth: '500px',
  }
};
