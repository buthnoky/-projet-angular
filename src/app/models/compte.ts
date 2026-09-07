import { Client } from "./client";

export interface Compte {
    id: number;
    numero_compte: string;
    solde: number;
    typeCompte: string;
    clientId: Client;


}