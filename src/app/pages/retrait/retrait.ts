import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Banque } from '../../services/banque';
@Component({
  selector: 'app-retrait',
  imports: [FormsModule],
  templateUrl: './retrait.html',
  styleUrl: './retrait.css',
})
export class Retrait {
  
  montant: number = 0;

  constructor (private banque: Banque) {}

  effectuerRetrait (){
    const data = {
      compteId: 1,
      montant: this.montant

    };

    this.banque.retrait(data).subscribe({
      next: (reponse) => {
        alert(reponse.message);
        console.log(reponse);

      },

      error: (erreur) =>{
        console.error(erreur);
        alert("Erreur lors du depot");

      }
      
    });
  }
}
