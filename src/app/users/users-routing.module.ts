import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListUserNasHmemComponent } from '../list-user-nas-hmem/list-user-nas-hmem.component';
import { UserCreateNasmaHmemComponent } from '../user-create-nasma-hmem/user-create-nasma-hmem.component';
import { UserUpdateNasmaHmemComponent } from '../user-update-nasma-hmem/user-update-nasma-hmem.component';
import { UserDetailNasmaHmemComponent } from '../user-detail-nasma-hmem/user-detail-nasma-hmem.component';

const routes: Routes = [
  { path: '', component: ListUserNasHmemComponent },

  { path: 'add', component: UserCreateNasmaHmemComponent },

  { path: 'update/:id', component: UserUpdateNasmaHmemComponent },

  { path: 'details/:id', component: UserDetailNasmaHmemComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UsersRoutingModule {}
