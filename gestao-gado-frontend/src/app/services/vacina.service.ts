import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Vacina } from '../models/entities';

@Injectable({ providedIn: 'root' })
export class VacinaService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/vacinas`;

  listar(): Observable<Vacina[]> {
    return this.http.get<Vacina[]>(this.base);
  }

  criar(body: Vacina): Observable<Vacina> {
    return this.http.post<Vacina>(this.base, body);
  }

  atualizar(id: number, body: Vacina): Observable<Vacina> {
    return this.http.put<Vacina>(`${this.base}/${id}`, body);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
