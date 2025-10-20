import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { GridstackComponent, GridstackModule } from 'gridstack/dist/angular';
import { NbThemeModule, NbLayoutModule, NbIconModule, NbButtonModule, NbAccordionModule, NbCardModule } from '@nebular/theme';
import { WidgetComponent } from './widget/widget.component';
import { SectionComponent } from './section/section.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; // ← important !

@NgModule({
  declarations: [
    AppComponent,
    WidgetComponent,
    SectionComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
     BrowserAnimationsModule,
    GridstackModule,
    NbThemeModule.forRoot({ name: 'default' }),
    NbLayoutModule,
    NbIconModule,
    NbButtonModule,
    NbAccordionModule,
    NbCardModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
   constructor() {
      GridstackComponent.addComponentToSelectorType([WidgetComponent, SectionComponent]) ;
   }
 }
