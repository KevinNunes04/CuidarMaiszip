import { useEffect } from 'react'
import { useArmazenamentoLocal } from './useArmazenamentoLocal.js'

const configuracaoInicial = {
  tamanhoTexto: 'normal',
  altoContraste: false,
  daltonismo: 'nenhum',
  textosNegrito: false,
  reduzirAnimacoes: false,
  botoesMaiores: false,
  leitorTela: false,
  modoEscuro: false,
  modoSimples: false,
  espacamentoMaior: false,
  focoVisivel: true,
}

export function useAcessibilidade() {
  const [acessibilidade, setAcessibilidade] = useArmazenamentoLocal('cuidarMaisAcessibilidade', configuracaoInicial)

  useEffect(() => {
    const classes = document.documentElement.classList
    classes.remove('texto-pequeno', 'texto-normal', 'texto-grande', 'texto-muito-grande')
    classes.add(`texto-${(acessibilidade.tamanhoTexto || 'normal').replace('muitoGrande', 'muito-grande')}`)
    classes.toggle('alto-contraste', Boolean(acessibilidade.altoContraste))
    classes.toggle('textos-negrito', Boolean(acessibilidade.textosNegrito))
    classes.toggle('reduzir-animacoes', Boolean(acessibilidade.reduzirAnimacoes))
    classes.toggle('botoes-maiores', Boolean(acessibilidade.botoesMaiores))
    classes.toggle('modo-escuro', Boolean(acessibilidade.modoEscuro))
    classes.toggle('modo-simples', Boolean(acessibilidade.modoSimples))
    classes.toggle('espacamento-maior', Boolean(acessibilidade.espacamentoMaior))
    classes.toggle('foco-visivel', Boolean(acessibilidade.focoVisivel))
    classes.remove('daltonismo-protanopia', 'daltonismo-deuteranopia', 'daltonismo-tritanopia', 'daltonismo-cinza')
    if (acessibilidade.daltonismo !== 'nenhum') classes.add(`daltonismo-${acessibilidade.daltonismo}`)
  }, [acessibilidade])

  return { acessibilidade: { ...configuracaoInicial, ...acessibilidade }, setAcessibilidade }
}
