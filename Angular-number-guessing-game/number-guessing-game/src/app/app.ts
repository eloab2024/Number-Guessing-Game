import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GameService } from './game.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule],
  templateUrl: './app.html',
})
export class App {
  tentativas: number = 0;
  numero: number = 0;
  recorde: number | null = null;
  resposta: string = '';

  constructor(private gameService: GameService) {}

  iniciar() {
    this.gameService.iniciarJogo().subscribe({
      next: (res) => {
        this.resposta = res.mensagem;
        this.tentativas = 0;
      },
      error: (err) => {
        console.error('Erro detalhado:', err);
        this.resposta = 'Erro ao conectar com o servidor';
      }
    });
  }

  chutar() {
    this.gameService.enviarPalpite(this.numero).subscribe({
      next: (res: string) => {
        this.resposta = res;
        this.tentativas++;

        if (res.includes('Parabéns')) {
          if (this.recorde === null || this.tentativas < this.recorde) {
            this.recorde = this.tentativas;
          }
        }
      },
      error: (err) => {
        console.error(err);
        this.resposta = 'Erro ao conectar com o servidor';
      },
    });
  }
}