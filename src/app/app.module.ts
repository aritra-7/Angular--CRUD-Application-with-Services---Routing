import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {ReactiveFormsModule} from '@angular/forms';
import {RouterModule} from '@angular/router';

import {AppComponent} from './app.component';
import {AppRoutingModule} from './app-routing.module';
import {ProductListComponent} from './components/product-list/product-list.component';
import {ProductFormComponent} from './components/product-form/product-form.component';
import {ProductEditComponent} from './components/product-edit/product-edit.component';
import {ProductCreateComponent} from './components/product-create/product-create.component';

@NgModule({
  declarations: [AppComponent, ProductListComponent, ProductFormComponent, ProductEditComponent, ProductCreateComponent],
  imports: [BrowserModule, ReactiveFormsModule, RouterModule, AppRoutingModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
