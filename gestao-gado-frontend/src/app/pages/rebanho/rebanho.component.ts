import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ContagemRebanho } from '../../models/entities';
import { ContagemRebanhoService } from '../../services/contagem-rebanho.service';

@Component({
  selector: 'app-rebanho',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './rebanho.component.html',
  styleUrl: './rebanho.component.css'
})
export class RebanhoComponent implements OnInit {
  private readonly service = inject(ContagemRebanhoService);

  lista: ContagemRebanho[] = [];
  editandoId: number | null = null;
  erro: string | null = null;

  form: ContagemRebanho = this.novoForm();

  ngOnInit(): void {
    this.carregar();
  }

  novoForm(): ContagemRebanho {
    return {
      dataReferencia: new Date().toISOString().slice(0, 10),
      quantidadeCabecas: 0,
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

  editar(item: ContagemRebanho): void {
    this.editandoId = item.id ?? null;
    this.form = {
      dataReferencia: item.dataReferencia.slice(0, 10),
      quantidadeCabecas: item.quantidadeCabecas,
      observacoes: item.observacoes ?? ''
    };
  }

  salvar(): void {
    this.erro = null;
    const payload: ContagemRebanho = {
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
