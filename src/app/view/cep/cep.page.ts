import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { arrowBack } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { Router } from '@angular/router';
import { Invertexto } from 'src/app/service/invertexto';

addIcons({
  arrowBack: arrowBack
})

@Component({
  selector: 'app-cep',
  templateUrl: './cep.page.html',
  styleUrls: ['./cep.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class CepPage implements OnInit {
  cep: string = '';
  dadosCep : any = null;
  errorMessage: string = '';

  constructor(private invertextoService: Invertexto,
    private router: Router) { }

  ngOnInit() {
  }

  buscarCep() {
    if(this.cep && this.cep.length === 8){
      this.invertextoService.getByCep(this.cep).subscribe(
        (response) => {
          console.log(response);
          this.dadosCep = response;
          this.errorMessage = '';
        },
        (error) => {
          console.error('Erro na requisição: ', error);
          this.dadosCep = null;
          this.errorMessage = 'Erro ao buscar dados pelo CEP. Verificar o número e tente novamente';
        }
      );
    }
    else{
      this.errorMessage = 'Por favor, insira um CEP válido';
    }
  }

  goToHome(){
    this.router.navigate(['/home']);
  }

}
