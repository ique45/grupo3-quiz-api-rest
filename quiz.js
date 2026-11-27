// Quiz de API REST - Grupo 3 (Casa Inteligente)
// Como rodar: node quiz.js
// A turma responde em voz alta e quem está no computador digita a letra (A, B ou C).

const readline = require('readline');

const perguntas = [
  {
    pergunta: 'Qual código significa que deu tudo certo?',
    opcoes: ['200', '404', '500'],
    certa: 'A',
    explicacao: 'Os códigos 2xx são de sucesso. O 200 quer dizer "OK".',
  },
  {
    pergunta: 'O código 404 quer dizer...',
    opcoes: ['Sucesso', 'Não encontrado', 'O servidor quebrou'],
    certa: 'B',
    explicacao: '404 é "Not Found": você pediu algo que não existe.',
  },
  {
    pergunta: 'Qual método HTTP cria um produto novo?',
    opcoes: ['GET', 'DELETE', 'POST'],
    certa: 'C',
    explicacao: 'POST cria. GET busca, PUT atualiza e DELETE apaga.',
  },
  {
    pergunta: 'Um erro 500 é culpa de quem?',
    opcoes: ['Do servidor', 'De quem fez o pedido', 'Da internet'],
    certa: 'A',
    explicacao: 'Os 5xx são erros do servidor. Os 4xx são erro de quem pediu.',
  },
  {
    pergunta: 'Para que serve o JSON Schema?',
    opcoes: ['Deixar a tela mais bonita', 'Conferir o formato da resposta', 'Deixar o servidor mais rápido'],
    certa: 'B',
    explicacao: 'Ele é o contrato: diz quais campos a resposta deve ter e de que tipo.',
  },
  {
    pergunta: 'Teste de API precisa abrir o navegador?',
    opcoes: ['Sim, sempre', 'Só no celular', 'Não'],
    certa: 'C',
    explicacao: 'Não precisa. Ele fala direto com o servidor, por isso é rápido.',
  },
];

// Cores do terminal
const verde = (t) => `\x1b[32m${t}\x1b[0m`;
const vermelho = (t) => `\x1b[31m${t}\x1b[0m`;
const ciano = (t) => `\x1b[36m${t}\x1b[0m`;
const negrito = (t) => `\x1b[1m${t}\x1b[0m`;

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const linhas = rl[Symbol.asyncIterator]();

async function perguntar(texto) {
  process.stdout.write(texto);
  const { value, done } = await linhas.next();
  if (done) process.exit(0);
  return value.trim();
}

async function main() {
  console.clear();
  console.log(ciano('=============================================='));
  console.log(negrito('   QUIZ: TESTES DE API REST - Grupo 3'));
  console.log(ciano('=============================================='));
  await perguntar('\nAperte Enter para começar...');

  let acertos = 0;

  for (let i = 0; i < perguntas.length; i++) {
    const p = perguntas[i];
    console.clear();
    console.log(ciano(`Pergunta ${i + 1} de ${perguntas.length}`) + `   |   Acertos: ${acertos}\n`);
    console.log(negrito(p.pergunta) + '\n');
    p.opcoes.forEach((opcao, j) => console.log(`  ${'ABC'[j]}) ${opcao}`));

    let resposta = '';
    while (!['A', 'B', 'C'].includes(resposta)) {
      resposta = (await perguntar('\nResposta da turma (A, B ou C): ')).toUpperCase();
    }

    if (resposta === p.certa) {
      acertos++;
      console.log('\n' + verde('✔ CERTO!'));
    } else {
      console.log('\n' + vermelho(`✘ Quase! A resposta certa é a ${p.certa}.`));
    }
    console.log(p.explicacao);

    const ultima = i === perguntas.length - 1;
    await perguntar(ultima ? '\nEnter para ver o resultado...' : '\nEnter para a próxima pergunta...');
  }

  console.clear();
  console.log(ciano('=============================================='));
  console.log(negrito(`   A turma acertou ${acertos} de ${perguntas.length}!`));
  console.log(ciano('=============================================='));
  if (acertos === perguntas.length) console.log(verde('\nTodos os testes passaram! ✔'));
  else if (acertos > perguntas.length / 2) console.log('\nQuase todos os testes passaram!');
  else console.log(vermelho('\nAlguns testes ficaram vermelhos. Bora revisar?'));
  console.log('\nObrigado! :)\n');
  rl.close();
}

main();
