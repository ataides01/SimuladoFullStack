import { Component } from '@angular/core';
import { AlunoService } from '../aluno.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-aluno-add',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './aluno-add.html'
})
export class AlunoAdd {
  nome = '';
  matricula = '';
  curso = '';

  constructor(private alunoService: AlunoService) {}

  adicionar(): void {
    if (this.nome.trim() && this.matricula.trim() && this.curso.trim()) {
      this.alunoService.adicionar({
        nome: this.nome,
        matricula: this.matricula,
        curso: this.curso
      });
      alert('Aluno adicionado com sucesso!');
      this.nome = this.matricula = this.curso = '';
    }
  }
}