import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';

@Component({
  selector: 'page-home',
  templateUrl: 'home.html'
})
export class HomePage {

  public nome: string = "Marcius Carneiro Bezerra";

  constructor(public navCtrl: NavController) {
  }

  public getNome(): string {
	return `Nome retornado por function: ${this.nome}`;
  }

}
