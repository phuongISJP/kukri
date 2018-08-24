import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { APP_BASE_HREF } from '@angular/common';

import { IstoolsModule } from './istools/istools.module';

import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpModule,
    RouterModule.forRoot(routes, { useHash: true }),
    IstoolsModule
  ],
  providers: [{
      provide: APP_BASE_HREF,
      useValue: '/'
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
