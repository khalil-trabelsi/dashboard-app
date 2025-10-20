import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StateService {

  collapsed = new Subject<any>();

  config: any = {}

  constructor() { }

  onCollapse(data: any) {
    console.log(data)
    this.collapsed.next(data)
  }
}
