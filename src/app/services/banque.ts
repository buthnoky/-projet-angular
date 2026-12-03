import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Compte } from '../models/compte';
import { Transaction } from '../models/transaction';

@Injectable({
  providedIn: 'root'
})
export class Banque {

  private apiUrl = 'https://backend-flask-upai.onrender.com';
  constructor(private http: HttpClient) {}

  getCompte(){
    return this.http.get<Compte[]>(`${this.apiUrl}/comptes`);
  }

  getTransaction() {
    return this.http.get<Transaction[]>(`${this.apiUrl}/transactions`);
      }
  
  depot(data:any):Observable<any>{
    return this.http.post(`${this.apiUrl}/depot`,data);
  }
    
  retrait(data:any):Observable<any>{
    return this.http.post(`${this.apiUrl}/retrait`,data);
    }

  virement(data:any):Observable<any>{
    return this.http.post(`${this.apiUrl}/virement`,data);
  }


  
}



  

