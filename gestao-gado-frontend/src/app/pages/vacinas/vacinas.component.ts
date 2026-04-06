import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Vacina } from '../../models/entities';
import { VacinaService } from '../../services/vacina.service';

@Component({
  selector: 'app-vacinas',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './vacinas.component.html',
  styleUrl: './vacinas.component.css'
})
export class VacinasComponent implements OnInit {
  private readonly service = inject(VacinaService);

  lista: Vacina[] = [];
  editandoId: number | null = null;
  erro: string | null = null;

  form: Vacina = this.novoForm();

  ngOnInit(): void {
    this.carregar();
  }

  novoForm(): Vacina {
    return {
      nome: '',
      dataAplicacao: new Date().toISOString().slice(0, 10),
      fabricante: '',
      lote: '',
      observacoes: ''
    };
  }

  carregar(): void {
    this.erro = null;
    this.service.listar().subscribe({
      next: (d) => (this.lista = d),
      error: () => (this.erro = 'Não foi possível carregar. Verifique se a API está em http://localhost:8080')
    });
  }

  novo(): void {
    this.editandoId = null;
    this.form = this.novoForm();
  }

  editar(item: Vacina): void {
    this.editandoId = item.id ?? null;
    this.form = {
      nome: item.nome,
      dataAplicacao: item.dataAplicacao.slice(0, 10),
      fabricante: item.fabricante ?? '',
      lote: item.lote ?? '',
      observacoes: item.observacoes ?? ''
    };
  }

  salvar(): void {
    this.erro = null;
    const payload: Vacina = {
      ...this.form,
      fabricante: this.form.fabricante || null,
      lote: this.form.lote || null,
      observacoes: this.form.observacoes || null
    };
    if (this.editandoId != null) {
      this.service.atualizar(this.editandoId, payload).subscribe({
        next: () => {
          this.novo();
          this.carregar();
        },
        error: () => (this.erro = 'Erro ao atualizar.')
      });
    } else {
      this.service.criar(payload).subscribe({
        next: () => {
          this.novo();
          this.carregar();
        },
        error: () => (this.erro = 'Erro ao criar.')
      });
    }
  }

  excluir(id: number | undefined): void {
    if (id == null) return;
    if (!confirm('Excluir este registro?')) return;
    this.service.remover(id).subscribe({
      next: () => {
        if (this.editandoId === id) this.novo();
        this.carregar();
      },
      error: () => (this.erro = 'Erro ao excluir.')
    });
  }
}
