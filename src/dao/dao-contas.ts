import { Conta } from '../models/conta';
export class DaoContas {

	private listContas:Array<Conta> = [];

	constructor() {

	}

	getList(): Array<Conta> {
		this.listContas = [{
			id: 1,
			description: "Alimentação"
		},{
			id: 2,
			description: "Lazer"
		},{
			id: 3,
			description: "Transporte"
		}];

		return this.listContas;
	}

	insert() {

	}

	edit() {

	}

	delete() {

	}
}