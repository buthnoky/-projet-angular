import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Banque } from '../../services/banque';
import { Compte } from '../../models/compte';
@Component({
  selector: 'app-virement',
  imports: [FormsModule, CommonModule],
  templateUrl: './virement.html',
  styleUrl: './virement.css',
})
export class Virement implements OnInit {

  comptes: Compte[] = [];

  compteSource!: number;
  compteDestination!: number;
  montant: number = 0;

  constructor(
    private banque: Banque,
    private router: Router
  
  ) {}

  ngOnInit(): void {
    this.banque.getCompte().subscribe({
      next: (reponse: any) => {
        
      this.comptes = reponse;

        console.log(this.comptes);
      },
      error: (err) => {
        console.error(err);
        
      }
      
    });

  }

 effectuerVirement() {
      const data = {
        compteSource: this.compteSource,
        compteDestination: this.compteDestination,
        montant: this.montant,
      };
        
      this.banque.virement(data).subscribe({
        next: (response: any) => {
          alert(response.message);
          this.compteSource = 0;
          this.compteDestination = 0;
          this.montant = 0;
        },
        error: (erreur) => {
          alert('Erreur lors du virement');
        }
      });
    }
}
