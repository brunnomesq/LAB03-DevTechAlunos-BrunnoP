(() => {
  // Estado em memória
  let alunos = [];
  let indiceEdicao = null; // null = criando; número = editando

  // Referências DOM
  const $ = (sel) => document.querySelector(sel);
  const form = $('#alunoForm');
  const btnSubmit = $('#btnSubmit');
  const btnCancelarEdicao = $('#btnCancelarEdicao');
  const tbody = $('#tbodyAlunos');
  const status = $('#status');
  const saidaRel = $('#saidaRelatorios');

  const inputNome = $('#nome');
  const inputIdade = $('#idade');
  const inputCurso = $('#curso');
  const inputNota = $('#notaFinal');

  // Utilidades
  const showStatus = (msg) => { status.textContent = msg; console.log(msg); };
  const clearStatus = () => { status.textContent = ''; };
  const limparForm = () => {
    form.reset();
    indiceEdicao = null;
    btnSubmit.textContent = 'Cadastrar';
    btnCancelarEdicao.hidden = true;
  };

  // Render tabela
  const renderTabela = () => {
    tbody.innerHTML = '';
    alunos.forEach((aluno, i) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${aluno.nome}</td>
        <td>${aluno.idade}</td>
        <td>${aluno.curso}</td>
        <td>${aluno.notaFinal.toFixed(1)}</td>
        <td>${aluno.isAprovado() ? 'Sim' : 'Não'}</td>
        <td>
          <button data-acao="editar" data-index="${i}">Editar</button>
          <button data-acao="excluir" data-index="${i}">Excluir</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  };

  // Submit (criar/editar)
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const nome = inputNome.value.trim();
    const idade = inputIdade.value;
    const curso = inputCurso.value;
    const notaFinal = inputNota.value;

    if (!nome || !idade || !curso || notaFinal === '') {
      alert('Preencha todos os campos!');
      return;
    }

    if (indiceEdicao === null) {
      const aluno = new window.Aluno(nome, idade, curso, notaFinal);
      alunos = [...alunos, aluno];
      showStatus(`Aluno cadastrado: ${aluno.toString()}`);
      alert('Aluno cadastrado com sucesso.');
    } else {
      alunos[indiceEdicao] = new window.Aluno(nome, idade, curso, notaFinal);
      showStatus(`Aluno editado: ${alunos[indiceEdicao].toString()}`);
      alert('Aluno atualizado com sucesso.');
    }

    renderTabela();
    limparForm();
  });

  // Cancelar edição
  btnCancelarEdicao.addEventListener('click', () => {
    limparForm();
    clearStatus();
  });

  // Delegação de eventos (Editar/Excluir)
  tbody.addEventListener('click', (ev) => {
    const btn = ev.target.closest('button');
    if (!btn) return;

    const index = Number(btn.getAttribute('data-index'));
    const acao = btn.getAttribute('data-acao');

    if (acao === 'excluir') {
      const nome = alunos[index]?.nome ?? 'Aluno';
      if (confirm(`Excluir ${nome}?`)) {
        alunos.splice(index, 1);
        renderTabela();
        showStatus(`Excluído: ${nome}`);
        alert('Aluno excluído.');
      }
    }

    if (acao === 'editar') {
      const a = alunos[index];
      indiceEdicao = index;
      inputNome.value = a.nome;
      inputIdade.value = a.idade;
      inputCurso.value = a.curso;
      inputNota.value = a.notaFinal;
      btnSubmit.textContent = 'Salvar';
      btnCancelarEdicao.hidden = false;
      showStatus(`Editando: ${a.toString()}`);
    }
  });

  // ===== Relatórios =====
  const btnAprovados = document.querySelector('#btnAprovados');
  const btnMediaNotas = document.querySelector('#btnMediaNotas');
  const btnMediaIdades = document.querySelector('#btnMediaIdades');
  const btnNomesOrdenados = document.querySelector('#btnNomesOrdenados');
  const btnQtdPorCurso = document.querySelector('#btnQtdPorCurso');

  const media = (nums) => nums.reduce((s, n) => s + n, 0) / (nums.length || 1);

  btnAprovados.addEventListener('click', () => {
    const lista = alunos.filter(a => a.isAprovado()).map(a => a.toString());
    saidaRel.textContent = lista.length ? lista.join('\n') : 'Nenhum aprovado.';
  });

  btnMediaNotas.addEventListener('click', () => {
    const m = media(alunos.map(a => a.notaFinal));
    saidaRel.textContent = `Média das notas: ${m.toFixed(2)}`;
  });

  btnMediaIdades.addEventListener('click', () => {
    const m = media(alunos.map(a => a.idade));
    saidaRel.textContent = `Média das idades: ${m.toFixed(2)}`;
  });

  btnNomesOrdenados.addEventListener('click', () => {
    const nomes = alunos.map(a => a.nome).sort((a, b) => a.localeCompare(b));
    saidaRel.textContent = nomes.length ? nomes.join('\n') : 'Sem alunos.';
  });

  btnQtdPorCurso.addEventListener('click', () => {
    const contagem = alunos.reduce((acc, a) => ({
      ...acc,
      [a.curso]: (acc[a.curso] || 0) + 1
    }), {});
    const linhas = Object.keys(contagem).sort().map(curso => `${curso}: ${contagem[curso]}`);
    saidaRel.textContent = linhas.length ? linhas.join('\n') : 'Sem alunos.';
  });

  // Render inicial
  renderTabela();
})();
