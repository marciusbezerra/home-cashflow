import {Conta }from '../models/conta'; 
import {Injectable }from "@angular/core"; 
import {SQLite, SQLiteObject }from '@ionic-native/sqlite'; 

@Injectable()
export class DaoContas {

	private db:SQLiteObject; 
	private listContas:Array < Conta >  = []; 

	constructor() {
	}

	async prepareDb(createTables:boolean = false):Promise < any >  {
		console.log("prepareDb..."); 
		let sqlite = new SQLite(); 
		if ( ! this.db) {
			this.db = await sqlite.create( {name:"data.db", location:"default"}); 
		}
		if (createTables) {
			let result = await this.db.executeSql("CREATE TABLE IF NOT EXISTS contas (id INTEGER PRIMARY KEY AUTOINCREMENT, description TEXT)", null); 
			console.log("Create table contas successful: " + JSON.stringify(result)); 
		}			
	}

    async getList():Promise < Array < Conta >>  {

		console.log('get list... '); 

		this.listContas = []; 
		let result = await this.db.executeSql("SELECT * FROM contas", null); 
		for (var i = 0; i < result.rows.length; i++) {
			var item = result.rows.item(i); 
			this.listContas.push( {
				id:item.id, 
				description:item.description
				}); 
		}

		return this.listContas; 
	}

	async insert(conta:Conta) {
		let result = await this.db.executeSql("INSERT INTO contas (description) VALUES (?)", [conta.description])
		console.log('dao-contas.insert: ' + JSON.stringify(result)); 
		conta.id = result.insertId; 
		this.listContas.push(conta); 
	}

	async edit(conta:Conta) {
		let result = await this.db.executeSql("update contas set description = ? where id = ?", [conta.description, conta.id]);
		console.log('dao-contas.edit: ' + JSON.stringify(result)); 
	}

	async delete(conta:Conta) {
		let result = await this.db.executeSql("delete from contas where id = ?", [conta.id]);
		console.log('dao-contas.delete: ' + JSON.stringify(result)); 
		let itemIndex = this.listContas.indexOf(conta); 
		this.listContas.splice(itemIndex, 1); 
	}
}