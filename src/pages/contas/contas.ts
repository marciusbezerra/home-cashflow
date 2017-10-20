import {Component }from '@angular/core'; 
import { Platform, ModalController, ToastController, AlertController } from 'ionic-angular'; 
import {DaoContas }from '../../dao/dao-contas'; 
import {Conta }from '../../models/conta'; 
import {FormContasPage }from '../form-contas/form-contas'; 
import * as angular from "angular"; 

@Component( {
	templateUrl:'contas.html'
})
export class ContasPage {

	public listContas:Array < Conta > ; 
	
	constructor(private platform:Platform, public modalCtrl:ModalController, private dao:DaoContas, 
		private toastCtrl:ToastController, private alertCtrl: AlertController) {
		this.platform.ready().then(async () =>  {
			try {
				await dao.prepareDb(true); 
				this.listContas = await this.dao.getList(); 
			}catch (error) {
				console.error("ContasPage.constructor: " + JSON.stringify(error)); 
			}; 			
		}); 
	}

	public formInsert() {
		try {

			let conta = new Conta(); 
			let modal = this.modalCtrl.create(FormContasPage,  {o:conta}); 
			modal.onDidDismiss(async data =>  {
				if (data) {
					try {
						await this.dao.insert(data); 
						this.toastCtrl.create( {
							message:"Conta incluída com sucesso!", 
							duration:1000
						}).present(); 
					}catch (error) {
						console.error("ContasPage.formInsert.onDidDismiss: " + JSON.stringify(error)); 
					}
				}
			}); 
			modal.present(); 			
			
		}catch (error) {
			console.error("ContasPage.formInsert: " + JSON.stringify(error)); 
		}
	}

	public formEdit(conta:Conta) {
		try {
			let modal = this.modalCtrl.create(FormContasPage,  {o:angular.copy(conta)}); 
			
					modal.onDidDismiss(async data =>  {
						if (data) {
							try {
								await this.dao.edit(data); //TODO: Mesmo que dê erro, a janela é fechada. Corrigir!
								angular.extend(conta, data); 
								this.toastCtrl.create( {
									message:"Conta modificada com sucesso!", 
									duration:1000
								}).present(); 								
							}catch (error) {
								console.error("ContasPage.formEdit.onDidDismiss: " + JSON.stringify(error)); 
							}
						}
					}); 
			
					modal.present(); 
		}catch (error) {
			console.error("ContasPage.formEdit: " + JSON.stringify(error)); 
		}
	}	

	public async delete(conta:Conta) {
		try {
			const alert = this.alertCtrl.create({
				title: "Exclusão de Conta",
				message: `Deseja excluir a conta '${conta.description}'?`,
				buttons: [ 
					{
					text: 'Sim',
					handler: () => 
						{
							this.dao.delete(conta).then(() => {
								this.toastCtrl.create( {
									message:"Conta excluída com sucesso!", 
									duration:1000
								}).present(); 		
							}, (error) => { console.error(error) }); 	
						}
					},
					{
						text: 'Não',
						role: 'cancel'
					}
				]
			});
			alert.present();
		}catch (error) {
			console.error("ContasPage.delete: " + JSON.stringify(error)); 
		}
		
	}
}