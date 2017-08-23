import { Component } from '@angular/core';
import { ViewController, NavParams } from 'ionic-angular';
import { Conta } from '../../models/conta'
//import { IonicPage, NavController, NavParams } from 'ionic-angular';

/**
 * Generated class for the FormContasPage page.
 *
 * See http://ionicframework.com/docs/components/#navigation for more info
 * on Ionic pages and navigation.
 */

//@IonicPage()
@Component({
  selector: 'page-form-contas',
  templateUrl: 'form-contas.html',
})
export class FormContasPage {

  public currentConta: Conta;

	constructor(public view: ViewController, params: NavParams) {
		this.currentConta = params.data;
	}
  //constructor(public navCtrl: NavController, public navParams: NavParams) {
  //}

  modalCancel() {
    this.view.dismiss();
  }

  modalSave() {
    this.view.dismiss();
  }

  // ionViewDidLoad() {
  //   console.log('ionViewDidLoad FormContasPage');
  // }

//var  storedItem;


// copy to variable before editing and store reference to original
// vm.edit = function(item) {
//     storedItem = item;
//     vm.editItem = angular.copy(item);
// }

// vm.save = function() {
//    angular.extend(storedItem, editItem);
//    vm.editItem = null;
//    storedItem = null;
// }  

}
