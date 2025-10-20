import {
  Component,
  ElementRef,
  inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { GridStackElement, GridStackOptions } from 'gridstack';
import {
  GridstackComponent,
  NgGridStackNode,
  NgGridStackOptions,
  NgGridStackWidget,
  nodesCB,
} from 'gridstack/dist/angular';
import { StateService } from './state.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title = 'mon-projet';

  state = inject(StateService);

  @ViewChild(GridstackComponent) gridComp?: GridstackComponent;

  gridStackOptions: NgGridStackOptions = {
    margin: 5,
    sizeToContent: true,
    minRow: 1,
    cellHeight: 60,
    children: [
      {
        selector: 'app-section',
        w: 12,
        h: 1,
        input: {
          id: '1',
        },
        id: '1',
        subGridOpts: {
          children: [],
          minRow: 1,
          acceptWidgets: true,
          sizeToContent: true,
        },
      },
      {
        selector: 'app-widget',
        w: 3,
        h: 1,
        id: '2',
        input: {
          id: '2',
        },
      },
      {
        selector: 'app-widget',
        w: 3,
        id: '3',
        sizeToContent: true,
        input: {
          id: '3',
        },
      },
    ],
    acceptWidgets: true,
    subGridOpts: {
      sizeToContent: true,
    },
  };

  ngOnInit(): void {
    this.state.collapsed.subscribe(
      (data: { id: string; isCollapsed: boolean }) => {
        if (data.isCollapsed) {
          const subNode = this.gridComp?.grid?.engine.nodes.find(
            (n) => n.subGrid && n.id === data.id
          );
          if (!data.id.includes('collapsed')) {
            console.log(subNode?.subGrid);
           this.state.config[`${data.id}`] = subNode?.subGrid?.save(true);

          }
          if (subNode) {
            const { x, y, w, h, id } = subNode;
            const widgetConfig = {
              x,
              y,
              w,
              h: 1,
              noResize: true,
              id: `${data.id}-collapsed`,
              input: { id: `${data.id}-collapsed`, isCollapsed: true },
              selector: 'app-section',
            };
            if (subNode?.el) {
              this.gridComp?.grid?.removeWidget(subNode.el);
            }
            const collapsedWidget =
              this.gridComp?.grid?.addWidget(widgetConfig);
          }
        } else {
          const id = data.id.split('-');
          console.log(id);
          const collapsedWidget = this.gridComp?.grid?.engine.nodes.find(
            (n) => n.id === `${data.id}`
          );
          if (!collapsedWidget) return;

          const { x, y, w, h } = collapsedWidget;

          if (collapsedWidget.el) {
            this.gridComp?.grid?.removeWidget(collapsedWidget.el);
          }

          const originalWidget = {
            x,
            y,
            w,
            id: '1',
            input: {
              id: '1',
              isCollapsed: false
            },
            selector: 'app-section',
            subGridOpts: {
              children: this.state.config[id[0]],
            },
          };
          const subgridWidget = this.gridComp?.grid?.addWidget(originalWidget);
        }
        console.log(this.state.config);
        console.log(data);
      }
    );
  }

  public onChange(data: nodesCB) {
    this.gridStackOptions.children = this.gridComp?.grid?.save(
      true
    ) as NgGridStackWidget[];
  }

  Add() {
    const elt = document.querySelector('[gs-id="1"]') as GridStackElement;
    this.gridComp?.grid?.update(elt, { h: 1 });
  }
}
