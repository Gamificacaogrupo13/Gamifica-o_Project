# Mudanças desde o guião 0.30, para continuar a narrativa

**Ponto de partida:** `NOME_DO_JOGO_Progresso (1).md`, guião narrativo versão 0.30, de 24/12/2026
**Atualizado a:** 27/12/2026
**Próxima entrega:** Parte B do GDD (documento de design do jogo), a 3/01/2027

**O texto do guião não mudou.** O que mudou foi a interface no Figma e o nome de um perfil no código. Este ficheiro diz o que isso implica para quem escreve as cenas e lista o que ficou por resolver. Usa-se ao lado do guião e não o substitui.

---

## 1. Onde a história está

- **Capítulo 1:** concluído.
- **Capítulo 2:** concluído. A numeração salta da cena 20 para a 22 por decisão do grupo.
- **Capítulo 3:** cenas 1 e 2 aprovadas. A cena 3 está por escrever.

**Retomar aqui:** terça-feira de manhã, depois da mensagem «Amanhã guardam-me um lugar?». A cena 3 tem de respeitar o que cada personagem sabe:

| Escolha na cena 2 | O que ficou combinado | Quem sabe o quê |
|---|---|---|
| A · Perguntar | O protagonista espera pela Mariana à entrada | Só o protagonista sabe o que aconteceu na paragem |
| B · Apontamentos | Reveem juntos os diapositivos | Só o protagonista sabe como foram as férias dela |
| C · Dar espaço | Nada em particular. Foi ela quem voltou a falar | O protagonista e o Tiago sabem que ela se afastou |

O próprio guião deixa em aberto a chegada da Mariana, o desenvolvimento do percurso do Tiago e a possibilidade de a Mariana procurar o gabinete de apoio psicológico.

---

## 2. O que mudou

### No Figma

| Elemento | Como ficou |
|---|---|
| **Fala** | Moldura normal, com o nome. O retrato espreita por trás da caixa, à esquerda |
| **Situação** (narração) | Moldura tracejada, sem nome nem retrato |
| **Pensamento** | Balão com bolinhas, sem nome, com o cenário escurecido |
| **Escolha** | «O que fazes?» com 2, 3 ou 4 opções |
| **Opção bloqueada** | Fica visível, com um cadeado e uma frase que explica o motivo |
| **Dica** | Abre num botão separado das opções |
| **Notificação** | Aparece **em baixo**, no lugar da caixa de texto. Há dois tipos: aviso e mensagem |
| **Barra superior** | Capítulo, semana, quatro indicadores, Avisos, Diário e Procurar apoio |
| **Passagem de tempo** | Folhas de calendário sobre um fundo de fim de tarde, com duas linhas de texto. Exemplo: «Dois meses depois…» e «Janeiro · Quarto» |

A barra superior ainda não está nos ecrãs de Fala, Situação e Pensamento. O Diário, «Onde procurar apoio» e o ecrã das classificações ainda não estão desenhados.

### No código

- O perfil **Skiller passou a Disruptor**, incluindo as respostas do questionário. Fica resolvido o «Por fazer no código» da entrada 19 do guião. Falta a mesma mudança no GDD (secção 4.1 e proto-personas).
- Nenhuma cena do guião está ainda no código. O `cenas.js` só tem quatro cenas de exemplo, e o `jogo.js` ainda usa três indicadores antigos em vez dos quatro aprovados.

---

## 3. O que isto pede a quem escreve

1. **Uma caixa, um tipo.** Cada bloco é Fala, Situação ou Pensamento. Se um parágrafo mistura narração e pensamento, são duas caixas.
2. **Textos curtos.** A caixa cresce com o texto e foi testada até 6 linhas, mas quanto maior é, mais tapa o cenário.
3. **Expressão em cada fala da Mariana e do Tiago.** Há quatro: **Neutra, Contente, Surpresa e Pensativa**. O guião ainda não indica nenhuma.
4. **Sem retrato:** Professor, Funcionária e Colega. Falam com o nome, mas sem imagem.
5. **Cenários que existem:** Sala de aula, Cantina, Pátio, Sala de convívio, Quarto e Serviços Académicos.
6. **Saltos de tempo.** Cada um precisa de uma frase e de uma linha com o momento e o local.
7. **Opção bloqueada.** Precisa da condição e de uma frase neutra que explique o motivo, sem culpar o jogador.

### Modelo para as cenas novas

```
Cena:
Capítulo e semana:
Cenário:

1. [Situação] texto
2. [Fala · Mariana · Pensativa] texto
3. [Pensamento] texto

Escolha: O que fazes?
- A · texto | Energia _ | Pressão _ | Preparação _ | Apoio _ | vai para:
- B · texto | Energia _ | Pressão _ | Preparação _ | Apoio _ | vai para:

Bloqueio (se houver): opção, condição e frase que explica
Dicas por perfil (se houver):
Entrada no Diário:
```

---

## 4. O que corrigir no guião 0.30

- [ ] **D1, notificação.** O guião diz que se abre «uma barra na parte superior do ecrã». Agora a notificação aparece em baixo.
- [ ] **Género do protagonista.** O jogo prevê guardar o género do jogador, mas há texto só no masculino: «Obrigado», «estudar sozinho» (cena 16), «suficientemente preparado» (opção B da cena 15), «deixa-te satisfeito» (cena 22) e «permaneces deitado» (cap. 3, cena 1). Podem usar frases neutras ou duas versões.
- [ ] **Cena 22, frase que nunca aparece.** «Devia ter dado mais atenção à preparação do trabalho.» pede menos de 14 no trabalho **com** participação. Pela grelha, quem participa tem no mínimo 9 + 1 + 5 = 15. Ou se muda a grelha, ou se retira a frase.
- [ ] **Dicas D6 e D8.** Referem-se a cenas que estão no arquivo de propostas. Têm de ser ligadas a decisões da história atual.

---

## 5. O que falta decidir ou escrever

### Mais urgente, porque responde ao feedback do professor

- [ ] **Escolha com «apoio social ≥ 40».** Nenhuma cena aprovada a usa; o exemplo que existe está no arquivo. Falta escolher a cena, a opção e a frase de bloqueio. Conta o apoio social do **fim da semana anterior**.
- [ ] **Aceitar, recusar ou renegociar.** O pedido do Tiago (cap. 2, cenas 9 e 10) já tem estas três respostas. Falta confirmar se é esta a cena de sobrecarga que o grupo quer mostrar e ligar-lhe as dicas.
- [ ] **O mesmo episódio com dois perfis.** Só D1 tem dicas para uma cena da história atual.
- [ ] **«Onde procurar apoio».** Confirmar os contactos reais da instituição.

### Valores

- [ ] **Efeitos nos indicadores.** Só há números até à cena 6 do cap. 2. Daí em diante só está escrito «sobe», «desce» ou «mantém-se».
- [ ] **Limites dos pensamentos variáveis.** Falta dizer a partir de que valor a pressão é «elevada» ou a energia «baixa», e qual ganha quando há várias condições ao mesmo tempo.
- [ ] **Recuperação.** Em que transições se aplicam o sono e o descanso, incluindo o sábado da semana 4 e as férias.

Sem estes valores não dá para testar a sério a fórmula da frequência.

### Texto

- [ ] **Diário.** As entradas aprovadas são só do primeiro dia. Falta decidir em que momentos há uma entrada nova.
- [ ] **Expressões** das falas já escritas.

### Decisões que também dependem da interface

- [ ] **Conversas por mensagem e chamadas.** Há muitas, sobretudo nos capítulos 2 e 3, e a notificação só foi desenhada para uma mensagem. Decidir se as conversas usam a caixa de Fala ou um ecrã de telemóvel.
- [ ] **Saída e jantar de sexta-feira** (cap. 2, cena 6). Não há cenário para estes momentos. Podem usar um dos seis que existem, pedir uma imagem nova ou ser contados sem mostrar o local.
- [ ] **Mariana em baixo.** Nenhuma das quatro expressões é triste. Decidir se a Pensativa chega ou se é preciso outro retrato.
- [ ] **Saltos curtos**, como «Nessa noite». Decidir se usam o calendário ou a proposta do céu.
- [ ] **Barra da Pressão.** Tem a cor das outras, mas nela um valor alto é mau.

---

## 6. Ordem sugerida

1. Escolher onde entra a condição «apoio social ≥ 40».
2. Escrever a cena 3 do capítulo 3 e decidir como a história termina.
3. Preencher os valores que faltam, a partir da cena 7 do capítulo 2.
4. Fazer as correções da secção 4.
5. Escrever as dicas e o Diário com a narrativa já fechada, como o grupo tinha combinado para as dicas.
