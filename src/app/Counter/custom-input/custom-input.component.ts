import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { customIncrement, increment, toggleCustomInput } from '../state/counter.actions';
import { AsyncPipe, CommonModule } from '@angular/common';
import { CounterState } from '../state/counter.state';
import { getToggle } from '../state/counter.selector';
import { Observable } from 'rxjs';
import { AppState } from 'src/app/store/app.state';

@Component({
  selector: 'app-custom-input',
  standalone: true,
  imports: [FormsModule, CommonModule, AsyncPipe],
  templateUrl: './custom-input.component.html',
  styleUrls: ['./custom-input.component.css']
})
export class CustomInputComponent {
  customValue : number = 0
  showCustomInput: Observable<boolean>|null = null
  constructor(private store : Store<AppState>){
    
  }

  ngOnInit(){
    this.showCustomInput = this.store.select(getToggle)
  }
  incrementBy(){
    this.store.dispatch(customIncrement({value : +this.customValue}))
  }

  onToggleClicked(){
      this.store.dispatch(toggleCustomInput())
  }
}
