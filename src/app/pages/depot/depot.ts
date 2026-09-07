import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Banque } from '../../services/banque';



export interface Transaction {
type: 'retrait' | 'depot' ;
montant: number;
}

@Component({
  selector: 'app-depot',
  imports: [FormsModule, ],
  templateUrl: './depot.html',
  styleUrl: './depot.css',
})


export class Depot implements OnInit {
  montant: number = 0; 
  compteId: number = 0;
  comptes: any[] = [];
  
  

  constructor (private banque: Banque) {}

  ngOnInit() : void {
    this.banque.getCompte().subscribe({
      next: (data) => {
        this.comptes = data;

      }
      
    });
    
  } 


  effectuerDepot (){
    const data = {
      compteId: this.compteId,
      montant: this.montant

    };

    this.banque.depot(data).subscribe({
      next: (reponse : any) => {
        alert(reponse.message);
      
      },

      error: (erreur) =>{
        
        alert("Erreur lors du depot");

      }
      
    });


    
  }
}
