import { Component, OnInit, signal } from '@angular/core';
import { Banque } from '../../services/banque';
import { DecimalPipe } from '@angular/common';
import { Depot } from '../depot/depot';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit { 
  compte=signal<any>(null);
  nombreTransactions = signal(0);
  totalDepot= signal(0);
  totalRetrait = signal(0);
  
  transactions=signal<any[]>([]);
  
  constructor( private banque: Banque){}
  ngOnInit() : void{
    this.banque.getTransaction().subscribe({
      next: (data) =>{ 
      this.transactions.set(data);
      this.nombreTransactions.set(data.length);

      this.totalDepot.set(data
        .filter((t: any)=> t.type_transaction === 'depot')
        .reduce((total: number, t: any) => total + t.montant, 0));

      this.totalRetrait.set(data
        .filter((t: any) => t.type_transaction ==='retrait')
        .reduce((total: number, t: any)=> total + t.montant, 0));  
     
      },  
      error: (err) => {
        console.error(err);
        
      }
    });
    
    this.banque.getCompte().subscribe({
     next: (data) => {
        this.compte.set(data);
        console.log( "compte reçu:", this.compte());
      },
      error: (error) => {
        console.error('Error compte:', error);
      }
    });
  }
 
}


