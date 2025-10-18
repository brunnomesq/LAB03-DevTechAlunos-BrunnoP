class Aluno {
  constructor(nome, idade, curso, notaFinal) {
    this.nome = nome;
    this.idade = Number(idade);
    this.curso = curso;
    this.notaFinal = Number(notaFinal);
  }

  isAprovado() {
    return this.notaFinal >= 7;
  }

  toString() {
    return `${this.nome} | ${this.idade} anos | ${this.curso} | Nota: ${this.notaFinal} (${this.isAprovado() ? 'Aprovado' : 'Reprovado'})`;
  }
}

// Disponibiliza no escopo global
window.Aluno = Aluno;
