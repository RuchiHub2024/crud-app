import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User, UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-table',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './user-table.component.html',
  styleUrl: './user-table.component.css'
})
export class UserTableComponent implements OnInit {

  constructor (private userService : UserService){}

  users :User[]=[];
  newUser: Partial<User> = {};
  

  ngOnInit(): void {
  
    this.userService.getUsers().subscribe(data => {
      this.users = data;
    });
  
  }


  addUser(): void {
    if (this.newUser.name && this.newUser.email) {
      this.userService.addUser(this.newUser as User).subscribe(user => {
        this.users.push(user);
        this.newUser = {};
      });
    }
  }



}
