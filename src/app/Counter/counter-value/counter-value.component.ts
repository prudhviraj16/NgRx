import { Component, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { CounterState } from '../state/counter.state';
import { getCounter, getToggle } from '../state/counter.selector';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { AppState } from 'src/app/store/app.state';

@Component({
  selector: 'app-counter-value',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './counter-value.component.html',
  styleUrls: ['./counter-value.component.css']
})
export class CounterValueComponent {
  count : Observable<number>|null = null

  constructor(private store : Store<AppState>){

  }

  ngOnInit(){
    this.count = this.store.select(getCounter)
  }
}
