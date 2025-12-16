import { Component } from '@angular/core';
import { User } from '../models/user-ghassen-hamdi';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../services/user.service-ghassen-hamdi';

@Component({
  selector: 'app-user-detail-ghassen-hamdi',
  templateUrl: './user-detail-ghassen-hamdi.component.html',
  styleUrl: './user-detail-ghassen-hamdi.component.css',
})
export class UserDetailghassenhamdiComponent {
  user!: User;
  id!: number;

  constructor(private route: ActivatedRoute, private service: UserService) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.service.getUserById(this.id).subscribe({
      next: (res) => {
        this.user = res.user;
      },
      error: (err) => console.error(err),
    });
  }
}
