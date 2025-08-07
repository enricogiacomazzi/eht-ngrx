import { Injectable, signal } from "@angular/core";
import { BehaviorSubject, of, shareReplay, switchMap } from "rxjs";




@Injectable({providedIn: 'root'})
export class CounterService {

    private _counter = 0;
    private counter$ = new BehaviorSubject<number>(this._counter);
    public counter = this.counter$.asObservable().pipe(
        switchMap(x => this.askToServer(x)),
        shareReplay(1)
    );

//   private _counter = signal<number>(0);
//   public counter = this._counter.asReadonly();
  // public counter = 0;

  public inc() {
    this._counter++;
    this.counter$.next(this._counter);
    // this._counter.update(x => x + 1);
  }

  public dec() {
    this._counter--;
    this.counter$.next(this._counter);
    // this._counter.update(x => x - 1);
  }

  private askToServer(value: number) {
    console.log('running to server');
    return of(value * 10);
  }
}