import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { GestacaoEspecial } from '../../models/entities';
import { GestacaoEspecialService } from '../../services/gestacao-especial.service';

@Component({
  selector: 'app-gestacoes-especiais',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './gestacoes-especiais.component.html',
  styleUrl: './gestacoes-especiais.component.css'
})
export class GestacoesEspeciaisComponent implements OnInit {
  private readonly service = inject(GestacaoEspecialService);

  lista: GestacaoEspecial[] = [];
  editandoId: number | null = null;
  erro: string | null = null;

  form: GestacaoEspecial & { dataPrevistaPartoInput: string } = this.novoForm();

  ngOnInit(): void {
    this.carregar();
  }

  novoForm(): GestacaoEspecial & { dataPrevistaPartoInput: string } {
    return {
      identificacaoAnimal: '',
      dataInicioGestacao: new Date().toISOString().slice(0, 10),
      dataPrevistaParto: null,
      dataPrevistaPartoInput: '',
      cuidadosEspeciais: ''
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

  editar(item: GestacaoEspecial): void {
    this.editandoId = item.id ?? null;
    const prev = item.dataPrevistaParto;
    this.form = {
      identificacaoAnimal: item.identificacaoAnimal,
      dataInicioGestacao: item.dataInicioGestacao.slice(0, 10),
      dataPrevistaParto: item.dataPrevistaParto,
      dataPrevistaPartoInput: prev ? prev.slice(0, 10) : '',
      cuidadosEspeciais: item.cuidadosEspeciais ?? ''
    };
  }

  salvar(): void {
    this.erro = null;
    const prev = this.form.dataPrevistaPartoInput?.trim();
    const payload: GestacaoEspecial = {
      identificacaoAnimal: this.form.identificacaoAnimal,
      dataInicioGestacao: this.form.dataInicioGestacao,
      dataPrevistaParto: prev ? prev : null,
      cuidadosEspeciais: this.form.cuidadosEspeciais || null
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
