import { CheckCircle2, ChevronDown, ChevronUp, Headphones, HelpCircle, MessageCircle, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import Botao from '../componentes/Botao.jsx'
import CampoTexto from '../componentes/CampoTexto.jsx'
import Cartao from '../componentes/Cartao.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'
import EstadoVazio from '../componentes/EstadoVazio.jsx'
import { mostrarToast } from '../utilidades/toast.js'
import { useAlteracoesNaoSalvas } from '../gancho/useAlteracoesNaoSalvas.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'

const perguntasFrequentes = [
  {
    id: 'senha',
    pergunta: 'Como recupero minha senha?',
    resposta: 'Toque em “Esqueci minha senha” na tela de login, gere o código de demonstração, confirme o código e crie uma nova senha.',
  },
  {
    id: 'medicamento',
    pergunta: 'Como adiciono um medicamento?',
    resposta: 'Abra Medicamentos pelo menu lateral e toque em “Adicionar medicamento”. Depois preencha nome, dose, horário e instruções.',
  },
  {
    id: 'consulta',
    pergunta: 'Como marco uma consulta como concluída?',
    resposta: 'Entre na Agenda, abra a consulta desejada e use o botão de concluir. Se marcar sem querer, é possível voltar para pendente.',
  },
  {
    id: 'foto',
    pergunta: 'Como altero minha foto de perfil?',
    resposta: 'Vá em Perfil, toque em Editar perfil e escolha uma imagem no campo de foto.',
  },
]

const chamadosIniciais = [
  {
    id: 'chamado-inicial-1',
    categoria: 'Dúvida',
    descricao: 'Gostaria de saber como alterar o horário de um medicamento.',
    status: 'Aberto',
    data: 'Hoje',
  },
]

export default function Suporte() {
  const [aba, setAba] = useState('abrir')
  const [categoria, setCategoria] = useState('Dúvida')
  const [mensagem, setMensagem] = useState('')
  const [faqAberto, setFaqAberto] = useState('senha')
  const [chamados, setChamados] = useArmazenamentoLocal('cuidarMaisChamados', chamadosIniciais)

  useAlteracoesNaoSalvas(Boolean(mensagem.trim()), 'Você começou a escrever um chamado. Deseja sair sem enviar?')

  const chamadosOrdenados = useMemo(() => [...chamados].reverse(), [chamados])

  function enviarChamado() {
    if (!mensagem.trim()) {
      mostrarToast('Descreva o problema antes de enviar o chamado.', 'aviso')
      return
    }

    const novoChamado = {
      id: crypto.randomUUID?.() || String(Date.now()),
      categoria,
      descricao: mensagem.trim(),
      status: 'Aberto',
      data: new Date().toLocaleDateString('pt-BR'),
    }

    setChamados((lista) => [...lista, novoChamado])
    setMensagem('')
    setAba('chamados')
    mostrarToast('Chamado criado com sucesso.')
  }

  function alternarStatusChamado(id) {
    setChamados((lista) => lista.map((item) => item.id === id ? { ...item, status: item.status === 'Resolvido' ? 'Aberto' : 'Resolvido' } : item))
    mostrarToast('Status do chamado atualizado.')
  }

  function removerChamado(id) {
    if (!confirm('Deseja apagar este chamado?')) return
    setChamados((lista) => lista.filter((item) => item.id !== id))
    mostrarToast('Chamado removido.')
  }

  return (
    <div className="pagina pagina-suporte">
      <div className="grade-suporte-acoes" aria-label="Ações de suporte">
        <button className={`cartao cartao-suporte-acao ${aba === 'abrir' ? 'ativo' : ''}`} onClick={() => setAba('abrir')}>
          <div className="item-lista"><MessageCircle/><div><strong>Abrir chamado</strong><span>Fale com nosso suporte</span></div></div>
        </button>
        <button className={`cartao cartao-suporte-acao ${aba === 'faq' ? 'ativo' : ''}`} onClick={() => setAba('faq')}>
          <div className="item-lista"><HelpCircle/><div><strong>Dúvidas frequentes</strong><span>Encontre respostas rápidas</span></div></div>
        </button>
        <button className={`cartao cartao-suporte-acao ${aba === 'chamados' ? 'ativo' : ''}`} onClick={() => setAba('chamados')}>
          <div className="item-lista"><Headphones/><div><strong>Meus chamados</strong><span>Acompanhe seus chamados</span></div></div>
        </button>
      </div>

      {aba === 'abrir' ? (
        <Cartao className="cartao-formulario-suporte">
          <h3>Novo chamado</h3>
          <label className="campo">
            <span>Categoria</span>
            <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
              <option>Dúvida</option>
              <option>Problema no aplicativo</option>
              <option>Agenda</option>
              <option>Medicamentos</option>
              <option>Conta e acesso</option>
            </select>
          </label>
          <CampoTexto rotulo="Descrição do problema" value={mensagem} onChange={(e)=>setMensagem(e.target.value)} placeholder="Explique o que aconteceu" />
          <Botao className="largura-total" onClick={enviarChamado}>Enviar chamado</Botao>
        </Cartao>
      ) : null}

      {aba === 'faq' ? (
        <Cartao className="cartao-faq-suporte">
          <div className="cabecalho-cartao-suporte">
            <div>
              <h3>Dúvidas frequentes</h3>
              <p>Toque em uma pergunta para ver a resposta.</p>
            </div>
          </div>
          <div className="lista-faq-suporte">
            {perguntasFrequentes.map((item) => {
              const aberto = faqAberto === item.id
              return (
                <button key={item.id} className={`pergunta-faq ${aberto ? 'ativa' : ''}`} onClick={() => setFaqAberto(aberto ? '' : item.id)}>
                  <span>{item.pergunta}</span>
                  {aberto ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  {aberto ? <p>{item.resposta}</p> : null}
                </button>
              )
            })}
          </div>
          <Botao variante="claro" className="largura-total" onClick={() => setAba('abrir')}>Ainda preciso de ajuda</Botao>
        </Cartao>
      ) : null}

      {aba === 'chamados' ? (
        <Cartao className="cartao-chamados-suporte">
          <div className="cabecalho-cartao-suporte">
            <div>
              <h3>Meus chamados</h3>
              <p>Acompanhe, resolva ou apague chamados simulados.</p>
            </div>
          </div>

          {chamadosOrdenados.length ? (
            <div className="lista-chamados-suporte">
              {chamadosOrdenados.map((chamado) => (
                <div key={chamado.id} className="chamado-suporte">
                  <div className="linha-entre">
                    <strong>{chamado.categoria}</strong>
                    <SeloStatus status={chamado.status} />
                  </div>
                  <small>{chamado.data}</small>
                  <p>{chamado.descricao}</p>
                  <div className="acoes-chamado-suporte">
                    <Botao variante="claro" onClick={() => alternarStatusChamado(chamado.id)}>
                      <CheckCircle2 size={16} /> {chamado.status === 'Resolvido' ? 'Reabrir' : 'Resolver'}
                    </Botao>
                    <Botao variante="perigo" onClick={() => removerChamado(chamado.id)}>
                      <Trash2 size={16} /> Apagar
                    </Botao>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EstadoVazio titulo="Nenhum chamado aberto" texto="Quando você criar um chamado, ele aparecerá aqui." />
          )}

          <Botao className="largura-total" onClick={() => setAba('abrir')}>Abrir novo chamado</Botao>
        </Cartao>
      ) : null}

      <Botao variante="claro" className="largura-total botao-atendimento-suporte" onClick={() => mostrarToast('Atendimento simulado iniciado.', 'aviso')}>Falar com atendimento</Botao>
    </div>
  )
}
