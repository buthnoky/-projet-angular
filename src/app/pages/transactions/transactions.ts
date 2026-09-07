import { Component, OnInit, signal  } from '@angular/core';
import { Banque} from '../../services/banque';
import { CommonModule } from '@angular/common';
import { DecimalPipe, DatePipe } from '@angular/common';

export interface transaction {
  id: number;
  type_transaction: string;
  montant: number;
  date_transaction: string;
}
@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, DecimalPipe, DatePipe],  
  templateUrl: './transactions.html',
  styleUrl: './transactions.css',
})

export class Transactions implements OnInit {
  transactions = signal<transaction[]> ([]);
  constructor(private banque: Banque) {} 

  ngOnInit(): void {
    // Initialization logic here
    this.banque.getTransaction ().subscribe({
      next: (data) => {

        this.transactions.set(data);
        console.log(this.transactions());
        
       
      },
      error: (error) => {
        console.error('Error fetching transactions:', error);
      }
    });
  }
}
