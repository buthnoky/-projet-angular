import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Transactions } from './pages/transactions/transactions';
import { Depot } from './pages/depot/depot';
import { Retrait } from './pages/retrait/retrait';
import { Virement } from './pages/virement/virement';

export const routes: Routes = [
    { path: '',component: Login},
    { path: 'dashboard', component: Dashboard },
    { path: 'transactions', component: Transactions},
    { path: 'depot', component: Depot },
    { path: 'retrait', component: Retrait},
    { path: 'virement', component: Virement }
];

