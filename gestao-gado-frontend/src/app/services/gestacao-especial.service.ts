import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { GestacaoEspecial } from '../models/entities';

@Injectable({ providedIn: 'root' })
export class GestacaoEspecialService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/gestacoes-especiais`;

  listar(): Observable<GestacaoEspecial[]> {
    return this.http.get<GestacaoEspecial[]>(this.base);
  }

  criar(body: GestacaoEspecial): Observable<GestacaoEspecial> {
    return this.http.post<GestacaoEspecial>(this.base, body);
  }

  atualizar(id: number, body: GestacaoEspecial): Observable<GestacaoEspecial> {
    return this.http.put<GestacaoEspecial>(`${this.base}/${id}`, body);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
