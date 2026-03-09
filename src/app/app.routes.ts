import { Routes } from '@angular/router';
import { ListPersonComponent } from './list-person/list-person';
import { EditPersonComponent } from './edit-person/edit-person';
import { DeletePersonComponent } from './delete-person/delete-person';

export const routes: Routes = [
 { path:'', component:ListPersonComponent },
 { path:'edit/:id', component:EditPersonComponent },
 { path:'delete/:id', component:DeletePersonComponent }
];