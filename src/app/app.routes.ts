import { Routes } from '@angular/router';
import { CreateCase } from './components/create-case/create-case';
import { Error } from './components/error/error';
import { SuccessMessage } from './components/success-message/success-message';

export const routes: Routes = [
    {path:'', redirectTo: '/create-case', pathMatch: 'full' },
    {path:'create-case', component: CreateCase},
    {path:'success-message', component: SuccessMessage},
    {path:'**', component: Error}
];
