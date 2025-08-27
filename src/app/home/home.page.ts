import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { people, pin } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule],
})
export class HomePage {
  constructor(private router: Router) {
    addIcons({ people, pin });
  }
  
  goToPessoaPage() {
    this.router.navigate(['pessoa']);
  }
  
  goToCepPage() {
    this.router.navigate(['/cep']);
  }
}
