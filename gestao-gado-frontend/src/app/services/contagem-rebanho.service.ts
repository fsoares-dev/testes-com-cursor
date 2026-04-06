import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ContagemRebanho } from '../models/entities';

@Injectable({ providedIn: 'root' })
export class ContagemRebanhoService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/contagens-rebanho`;

  listar(): Observable<ContagemRebanho[]> {
    return this.http.get<ContagemRebanho[]>(this.base);
  }

  criar(body: ContagemRebanho): Observable<ContagemRebanho> {
    return this.http.post<ContagemRebanho>(this.base, body);
  }

  atualizar(id: number, body: ContagemRebanho): Observable<ContagemRebanho> {
    return this.http.put<ContagemRebanho>(`${this.base}/${id}`, body);
  }

  remover(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
