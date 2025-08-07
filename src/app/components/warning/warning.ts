import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CounterService } from '../../services/counter.service';
import { AsyncPipe } from '@angular/common';
import { map } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectCounterExeced, selectCounterValue } from '../../state/counter/counter.selectors';

@Component({
  selector: 'ng-warning',
  imports: [AsyncPipe],
  templateUrl: './warning.html',
  styleUrl: './warning.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Warning {
  private store = inject(Store);
  protected check = this.store.selectSignal(selectCounterExeced);
  // protected check = this.store.select(selectCounterValue).pipe(map(x => x > 5));

  // protected cs = inject(CounterService);
  // protected check = this.cs.counter.pipe(map(x => x > 5));


  protected render() {
    console.log('render');
    return '';
  }


  protected tmp() {
    console.log('nothing');
  }
}
