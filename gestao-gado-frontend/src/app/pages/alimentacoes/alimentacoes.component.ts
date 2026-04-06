import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Alimentacao } from '../../models/entities';
import { AlimentacaoService } from '../../services/alimentacao.service';

@Component({
  selector: 'app-alimentacoes',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './alimentacoes.component.html',
  styleUrl: './alimentacoes.component.css'
})
export class AlimentacoesComponent implements OnInit {
  private readonly service = inject(AlimentacaoService);

  lista: Alimentacao[] = [];
  editandoId: number | null = null;
  erro: string | null = null;

  form: Alimentacao = this.novoForm();

  ngOnInit(): void {
    this.carregar();
  }

  novoForm(): Alimentacao {
    return {
      data: new Date().toISOString().slice(0, 10),
      tipoAlimento: '',
      quantidadeKg: 0,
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

  editar(item: Alimentacao): void {
    this.editandoId = item.id ?? null;
    this.form = {
      data: this.sliceDate(item.data),
      tipoAlimento: item.tipoAlimento,
      quantidadeKg: Number(item.quantidadeKg),
      observacoes: item.observacoes ?? ''
    };
  }

  private sliceDate(s: string): string {
    return s.length >= 10 ? s.slice(0, 10) : s;
  }

  salvar(): void {
    this.erro = null;
    const payload: Alimentacao = {
      ...this.form,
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
