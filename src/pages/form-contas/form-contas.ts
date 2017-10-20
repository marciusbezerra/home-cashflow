import { Component } from '@angular/core';
import { ViewController, NavParams } from 'ionic-angular';
import { Conta } from '../../models/conta'

@Component({
  selector: 'page-form-contas',
  templateUrl: 'form-contas.html',
})
export class FormContasPage {

  public currentConta: Conta;

	constructor(public view: ViewController, params: NavParams) {
		this.currentConta = params.data.o;
	}

  modalCancel() {
    this.view.dismiss();
  }

  modalSave() {
    this.view.dismiss(this.currentConta);
  }

}
