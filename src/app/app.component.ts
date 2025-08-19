import { Component } from '@angular/core';
import { UserTableComponent } from './components/user-table/user-table.component';


@Component({
  selector: 'app-root',
  imports: [UserTableComponent],
  template:`<app-user-table></app-user-table>`
})
export class AppComponent {
  title = 'crud-app';


}
