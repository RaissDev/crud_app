import { Routes } from '@angular/router';
import { ListComponent } from './crud/list/list.component';
import { AddComponent } from './crud/list/add/add.component';
import { UpdateComponent } from './crud/list/update/update.component';
export const routes: Routes = [
    {path:'',component : ListComponent},
    {path:'add' , component:AddComponent},
    {path:'update/:id', component:UpdateComponent}
];
