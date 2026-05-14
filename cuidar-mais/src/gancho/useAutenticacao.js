import { useState } from 'react'
import { useArmazenamentoLocal } from './useArmazenamentoLocal.js'
import { contaDemo, usuarioDemo } from '../dados/dadosUsuario.js'

function normalizarEmail(email = '') {
  return email.trim().toLowerCase()
}

export function useAutenticacao() {
  const [usuarios, setUsuarios] = useArmazenamentoLocal('cuidarMaisUsuarios', [usuarioDemo])
  // Sessão propositalmente não fica salva no localStorage.
  // Assim, ao abrir/rodar o projeto novamente, a aplicação sempre começa na tela de login.
  const [sessao, setSessao] = useState(null)

  function entrar(email, senha) {
    const emailNormalizado = normalizarEmail(email)
    const usuarioCadastrado = usuarios.find((item) => normalizarEmail(item.email) === emailNormalizado && item.senha === senha)
    if (usuarioCadastrado) {
      setSessao(usuarioCadastrado)
      return { sucesso: true, usuario: usuarioCadastrado }
    }

    if (emailNormalizado === normalizarEmail(contaDemo.email) && senha === contaDemo.senha) {
      const demoAtualizado = usuarios.find((item) => normalizarEmail(item.email) === normalizarEmail(contaDemo.email)) || usuarioDemo
      const usuario = { ...usuarioDemo, ...demoAtualizado, email: contaDemo.email, senha: contaDemo.senha }
      setSessao(usuario)
      return { sucesso: true, usuario }
    }

    return { sucesso: false, erro: 'E-mail ou senha inválidos.' }
  }

  function cadastrar(dados) {
    const emailNormalizado = normalizarEmail(dados.email)
    if (!emailNormalizado) return { sucesso: false, erro: 'Informe um e-mail válido.' }

    if (usuarios.some((item) => normalizarEmail(item.email) === emailNormalizado)) {
      return { sucesso: false, erro: 'Já existe uma conta com esse e-mail.' }
    }

    const novoUsuario = {
      ...dados,
      email: emailNormalizado,
      id: crypto.randomUUID?.() || String(Date.now()),
      foto: dados.foto || '',
    }

    setUsuarios((lista) => [...lista, novoUsuario])
    return { sucesso: true, usuario: novoUsuario }
  }

  function atualizarUsuario(dados) {
    const usuarioAtualizado = { ...sessao, ...dados, email: normalizarEmail(dados.email || sessao?.email) }
    setSessao(usuarioAtualizado)
    setUsuarios((lista) => {
      const existe = lista.some((item) => item.id === usuarioAtualizado.id || normalizarEmail(item.email) === normalizarEmail(usuarioAtualizado.email))
      if (!existe) return [...lista, usuarioAtualizado]
      return lista.map((item) => (item.id === usuarioAtualizado.id || normalizarEmail(item.email) === normalizarEmail(usuarioAtualizado.email) ? usuarioAtualizado : item))
    })
  }

  function redefinirSenha(email, novaSenha) {
    const emailNormalizado = normalizarEmail(email)
    const usuarioEncontrado = usuarios.find((item) => normalizarEmail(item.email) === emailNormalizado)
    if (!usuarioEncontrado) {
      return { sucesso: false, erro: 'E-mail não encontrado.' }
    }

    const usuarioAtualizado = { ...usuarioEncontrado, email: emailNormalizado, senha: novaSenha }
    setUsuarios((lista) => lista.map((item) => (normalizarEmail(item.email) === emailNormalizado ? usuarioAtualizado : item)))
    setSessao(usuarioAtualizado)
    return { sucesso: true, usuario: usuarioAtualizado }
  }

  function sair() {
    setSessao(null)
  }

  return { usuarios, sessao, entrar, cadastrar, atualizarUsuario, redefinirSenha, sair }
}
