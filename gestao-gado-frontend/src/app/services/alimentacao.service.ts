import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Alimentacao } from '../models/entities';

@Injectable({ providedIn: 'root' })
export class AlimentacaoService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/alimentacoes`;

  listar(): Observable<Alimentacao[]> {
    return this.http.get<Alimentacao[]>(this.base);
  }

  criar(body: Alimentacao): Observable<Alimentacao> {
    return this.http.post<Alimentacao>(this.base, body);
  }

  atualizar(id: number, body: Alimentacao): Observable<Alimentacao> {
    return this.http.put<Alimentacao>(`${this.base}/${id}`, body);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
