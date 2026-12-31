// Os dados narrativos estão separados do estado da partida.
//
// Cada cena tem uma lista de falas, que avançam uma a uma:
//   quem       'mariana', 'tiago' ou 'protagonista'. Sem "quem", é um texto de situação.
//   expressao  neutra, contente, surpresa, pensativa ou desanimo (só Mariana e Tiago)
//   tipo       'pensamento', 'aviso' ou 'escolha'. Nas falas normais não é preciso.
//              'mensagem' e 'mural' são os dois ecrãs do fim do jogo
//   titulo     título do aviso, pergunta da escolha ou nome de quem fala sem ter
//              avatar (nesse caso, com tipo 'fala', como o professor)
// Dentro dos textos, {nome} é trocado pelo nome do jogador.
//
// O texto também pode mudar com o percurso. Há três formas:
//   { decisao: 'primeiraApresentacao', apresentar: '...', preparar: '...' }
//     mostra o texto da opção escolhida nessa decisão
//   { pressao: '...', energia: '...', apoio: '...', preparacao: '...', equilibrado: '...' }
//     mostra o texto do estado do protagonista (as condições estão na store)
//   [{ decisao: 'pedidoTiago', opcao: 'aceitar', texto: '...' }, ..., { texto: '...' }]
//     mostra o primeiro texto que corresponda ao que o jogador escolheu; o último serve
//     para os restantes casos
//
// Uma fala com "se" só aparece a quem tomou essa decisão:
//   { se: { decisao: 'noiteLivre', opcao: 'amigos' }, texto: '...' }
//
// Com "passagem", a cena começa com uma transição que mostra o momento e o local.
// Usa-se quando muda o sítio ou passa tempo. Com "soSeMudarLocal", só aparece a quem
// vem de outro sítio.
//
// Com "calendario", mostra as folhas do calendário com esse mês. Usa-se quando passam
// semanas ou meses.
//
// No fim das falas, a cena mostra as "opcoes" ou segue para a "proximaCena",
// que pode depender de uma decisão: { decisao: 'primeiraEscolha', almoco: '...', matricula: '...' }.
//
// Com "aoSair", os indicadores mudam ao passar para a cena seguinte (uma noite de sono,
// por exemplo). "guardarProva" guarda os indicadores para a nota da frequência e
// "calcularNotas" calcula as duas notas. "guardarApoio" guarda o apoio social antes das
// férias e "registarSobrecarga" regista se o protagonista está em sobrecarga nesse momento.
// "fazerBalanco" resume o ano no fim do jogo e guarda o resultado como decisões.
//
// Uma opção com "apoioMinimo" fica bloqueada se o apoio antes das férias for menor. Nesse
// caso, aparece com o texto de "bloqueio".
//
// Cada capítulo tem o seu ficheiro. Aqui juntam-se todos numa só lista.
import { cenasCapitulo1 } from './cenasCapitulo1'
import { cenasCapitulo2 } from './cenasCapitulo2'
import { cenasCapitulo3 } from './cenasCapitulo3'
import { cenasCapitulo4 } from './cenasCapitulo4'

export const cenas = {
  ...cenasCapitulo1,
  ...cenasCapitulo2,
  ...cenasCapitulo3,
  ...cenasCapitulo4,
}
