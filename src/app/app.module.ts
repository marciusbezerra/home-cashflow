import { BrowserModule } from '@angular/platform-browser';
import { ErrorHandler, NgModule } from '@angular/core';
import { IonicApp, IonicErrorHandler, IonicModule } from 'ionic-angular';
import { SplashScreen } from '@ionic-native/splash-screen';
import { StatusBar } from '@ionic-native/status-bar';
import { DaoContas } from '../dao/dao-contas'; 
import { SQLite } from '@ionic-native/sqlite'; 

import { MyApp } from './app.component';
import { HomePage } from '../pages/home/home';
import { ContasPage } from '../pages/contas/contas';
import { FormContasPage } from '../pages/form-contas/form-contas';
import { LancamentosPage } from '../pages/lancamentos/lancamentos';

@NgModule({
  declarations: [
    MyApp,
    HomePage,
    ContasPage,
    FormContasPage,
    LancamentosPage
  ],
  imports: [
    BrowserModule,
    IonicModule.forRoot(MyApp)
  ],
  bootstrap: [IonicApp],
  entryComponents: [
    MyApp,
    HomePage,
    ContasPage,
    FormContasPage,
    LancamentosPage
  ],
  providers: [
    StatusBar,
    SplashScreen,
    DaoContas,
    SQLite,
    {provide: ErrorHandler, useClass: IonicErrorHandler}
  ]
})
export class AppModule {}
