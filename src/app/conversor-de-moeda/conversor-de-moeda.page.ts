import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { Invertexto } from 'src/app/service/invertexto';
import { addIcons } from 'ionicons';
import { arrowBack } from 'ionicons/icons';

addIcons({
  arrowBack: arrowBack
});

@Component({
  selector: 'app-conversor-de-moeda',
  templateUrl: './conversor-de-moeda.page.html',
  styleUrls: ['./conversor-de-moeda.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class ConversorDeMoedaPage implements OnInit {
  conversion: string | null = null;
  dadosConversao: { price: number; timestamp: number } | null = null;

  resultado: { price: number; timestamp: number } | null = null;

  errorMessage: string = '';

  constructor(private invertextoService: Invertexto, private router: Router) {}

  ngOnInit() {}

  converterMoeda(): void {
    if (!this.conversion) {
      this.resultado = null;
      this.errorMessage = 'Preencha todos os campos corretamente.';
      return;
    }
  
    this.invertextoService.converterMoeda(this.conversion).subscribe({
      next: (response) => {
        this.resultado = response[this.conversion!] || null;
        this.errorMessage = '';
      },
      error: () => {
        this.resultado = null;
        this.errorMessage = 'Erro ao converter moeda. Tente novamente.';
      }
    });
  }
  
  

  goToHome(): void {
    this.router.navigate(['/home']);
  }
}














