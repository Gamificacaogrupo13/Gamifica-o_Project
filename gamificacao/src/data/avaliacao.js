// Regras para calcular as notas do Capítulo 2 e o balanço do Capítulo 4.

// Valores que cada decisão dá ao trabalho de grupo (a soma vai de 10 a 20).
const pontosTrabalho = {
  entregaTrabalho: { aperfeicoar: 12, essencial: 9, descansar: 11 },
  preparacaoOral: { ensaioConjunto: 3, ensaioIndividual: 3, improvisar: 1 },
  apresentacaoTrabalho: { autonomia: 5, mariana: 0, topicos: 5 },
}

export function calcularTrabalho(decisoes) {
  let nota = 0
  for (const [decisao, pontos] of Object.entries(pontosTrabalho)) {
    nota += pontos[decisoes[decisao]]
  }
  return nota
}

// Média dos indicadores à entrada da prova: preparação 65%, energia 20%,
// falta de pressão 10% e apoio 5%. A divisão por 500 passa o resultado para 0 a 20.
export function calcularFrequencia({ energia, pressao, preparacao, apoio }) {
  const soma = preparacao * 65 + energia * 20 + (100 - pressao) * 10 + apoio * 5
  return Math.round(soma / 500)
}

// Um ponto por cada condição cumprida, de 0 a 3. O jogador não vê esta soma.
export function calcularPontosAcademicos(notas, preparacao) {
  let pontos = 0
  if (notas.frequencia >= 14) pontos++
  if (notas.trabalho >= 14) pontos++
  if (preparacao >= 75) pontos++
  return pontos
}

// Escolhe um dos quatro finais. O segundo tem duas versões: uma para quem chega ao fim
// ainda em sobrecarga e outra para quem passou por ela várias vezes, mas recuperou.
export function escolherFinal(pontos, { energia, pressao, apoio }, vezesEmSobrecarga) {
  const estaBem = energia > 45 && pressao < 50

  if (pontos >= 2) {
    if (!estaBem) return 'precoDosResultados'
    return vezesEmSobrecarga >= 3 ? 'recuperacao' : 'equilibrio'
  }
  return estaBem && apoio >= 55 ? 'maisDoQueNotas' : 'umPassoDeCadaVez'
}
