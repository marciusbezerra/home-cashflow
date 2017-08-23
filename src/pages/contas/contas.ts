import { Component } from '@angular/core';
import { ModalController } from 'ionic-angular';
import { DaoContas } from '../../dao/dao-contas';
import { Conta } from '../../models/conta';
import { FormContasPage } from '../form-contas/form-contas';

@Component({
	templateUrl: 'contas.html'
})
export class ContasPage {

	private dao: DaoContas;
	public listContas: Array<Conta>;
	
	constructor(public modalCtrl: ModalController) {
		this.dao = new DaoContas();
		this.listContas = this.dao.getList();
	}

	public formInsert() {
		let conta = new Conta();
		conta.id = 0;
		conta.description = "nova conta..";
		let modal = this.modalCtrl.create(FormContasPage, conta);
		modal.present();
		alert(conta);
	}
}