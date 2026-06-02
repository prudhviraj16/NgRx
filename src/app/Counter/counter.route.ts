import { Routes } from '@angular/router';
import { CounterComponent } from './counter.component';

export const counterRoutes: Routes = [
    { path: '', redirectTo:'counter', pathMatch: 'full' },
    { path: 'counter', component: CounterComponent },
];