import { Component, Input, ViewChild, ViewContainerRef } from '@angular/core';
import { BaseWidget } from 'gridstack/dist/angular';
import { StateService } from '../state.service';

@Component({
  selector: 'app-section',
  templateUrl: './section.component.html',
  styleUrl: './section.component.css'
})
export class SectionComponent extends BaseWidget {
  @Input() isCollapsed: boolean = false;
  @Input() id: string = "";
  @ViewChild('container', { read: ViewContainerRef, static: true}) public container?: ViewContainerRef;
  constructor(private state: StateService) {
    super();
  }

 toggle() {
  if (this.id.includes("collapsed")) {
      this.state.onCollapse({id: this.id, isCollapsed: false})
      return;
  }
  this.isCollapsed = !this.isCollapsed;
  this.state.onCollapse({id: this.id, isCollapsed: this.isCollapsed})
}

}
