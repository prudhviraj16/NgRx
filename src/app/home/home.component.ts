import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { fetchData, fetchDataFailed, fetchDataLoading } from './state/home.actions';
import { getUsers } from './state/home.selector';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})

export class HomeComponent {
  users : any
  constructor(private store : Store) {
    this.users = this.store.select(getUsers);
    console.log(this.users)
    this.store.dispatch(fetchDataLoading());
    this.store.dispatch(fetchData({ users: [] }));
    this.store.dispatch(fetchDataFailed({ error: 'Error loading users' }));
  }
}
