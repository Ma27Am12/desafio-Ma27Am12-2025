class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const brinquedosValidos = ['RATO', 'BOLA', 'NOVELO', 'LASER', 'CAIXA', 'SKATE'];
    const animaisValidos = {
      Rex: ['RATO', 'BOLA'],
      Mimi: ['BOLA', 'LASER'],
      Fofo: ['BOLA', 'RATO', 'LASER'],
      Zero: ['RATO', 'BOLA'],
      Bola: ['CAIXA', 'NOVELO'],
      Bebe: ['LASER', 'RATO', 'BOLA'],
      Loco: ['SKATE', 'RATO']
    };
    const gatos = ['Mimi', 'Fofo', 'Zero'];

    const pessoa1 = brinquedosPessoa1.split(',');
    const pessoa2 = brinquedosPessoa2.split(',');
    const animais = ordemAnimais.split(',');

    // Validação
    const brinquedosDuplicados = new Set([
    ...pessoa1.filter((item, i, arr) => arr.indexOf(item) !== i),
    ...pessoa2.filter((item, i, arr) => arr.indexOf(item) !== i)
    ]);
    const brinquedosInvalidos = [...pessoa1, ...pessoa2].filter(b => !brinquedosValidos.includes(b));
    const animaisDuplicados = new Set(animais.filter((item, i, arr) => arr.indexOf(item) !== i));
    const animaisInvalidos = animais.filter(a => !animaisValidos[a]);

    if (animaisInvalidos.length > 0 || animaisDuplicados.size > 0) {
      return { erro: 'Animal inválido' };
    }

    if (brinquedosInvalidos.length > 0 || brinquedosDuplicados.size > 0) {
      return { erro: 'Brinquedo inválido' };
    }

    const lista = [];
    const adotadosPorPessoa = { 1: [], 2: [] };

    for (const animal of animais.sort()) {
      const brinquedosAnimal = animaisValidos[animal];
      let destino = `${animal} - abrigo`;

      const pessoa1Compatível = animal === 'Loco'
        ? brinquedosAnimal.every(b => pessoa1.includes(b))
        : verificaCompatibilidade(pessoa1, brinquedosAnimal);

      const pessoa2Compatível = animal === 'Loco'
        ? brinquedosAnimal.every(b => pessoa2.includes(b))
        : verificaCompatibilidade(pessoa2, brinquedosAnimal);

      // Gatos não podem ser adotados se ambos forem compatíveis
      if (gatos.includes(animal)) {
        if (pessoa1Compatível && pessoa2Compatível) {
          destino = `${animal} - abrigo`;
        } else if (pessoa1Compatível && adotadosPorPessoa[1].length < 3) {
          destino = `${animal} - pessoa 1`;
          adotadosPorPessoa[1].push(animal);
        } else if (pessoa2Compatível && adotadosPorPessoa[2].length < 3) {
          destino = `${animal} - pessoa 2`;
          adotadosPorPessoa[2].push(animal);
        }
      }
      // Loco precisa de companhia
      else if (animal === 'Loco') {
        const pessoa1Pode = pessoa1Compatível && adotadosPorPessoa[1].length > 0;
        const pessoa2Pode = pessoa2Compatível && adotadosPorPessoa[2].length > 0;

        if (pessoa1Pode && adotadosPorPessoa[1].length < 3) {
          destino = `${animal} - pessoa 1`;
          adotadosPorPessoa[1].push(animal);
        } else if (pessoa2Pode && adotadosPorPessoa[2].length < 3) {
          destino = `${animal} - pessoa 2`;
          adotadosPorPessoa[2].push(animal);
        }
      }
      // Regras normais
      else {
        if (pessoa1Compatível && !pessoa2Compatível && adotadosPorPessoa[1].length < 3) {
          destino = `${animal} - pessoa 1`;
          adotadosPorPessoa[1].push(animal);
        } else if (!pessoa1Compatível && pessoa2Compatível && adotadosPorPessoa[2].length < 3) {
          destino = `${animal} - pessoa 2`;
          adotadosPorPessoa[2].push(animal);
        }
      }

      lista.push(destino);
    }

    return { lista };
  }
}

function verificaCompatibilidade(brinquedosPessoa, brinquedosAnimal) {
  let index = 0;
  for (const brinquedo of brinquedosPessoa) {
    if (brinquedo === brinquedosAnimal[index]) {
      index++;
    }
    if (index === brinquedosAnimal.length) return true;
  }
  return false;
}

export { AbrigoAnimais as AbrigoAnimais };
