import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GameService {

  private apiUrl = 'http://127.0.0.1:3000';

  constructor(private http: HttpClient) {}

  iniciarJogo() {
    return this.http.get(`${this.apiUrl}/game`, { responseType: 'text' as const });
  }

  enviarPalpite(numero: number) {
    return this.http.get(`${this.apiUrl}/guess?numero=${numero}`, { responseType: 'text' as const });
  }
}