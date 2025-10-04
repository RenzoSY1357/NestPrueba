import { Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';

@Injectable()
export class UsuariosService {

  private db: Low<any>;

  constructor(){
    const adaptador = new JSONFile('src/db/db.json');
    this.db = new Low(adaptador, {usuarios: []});
    
  }

  async findAll(){
    await this.db.read(); //se bloquea
    return this.db.data.users;
  }

  async new(usuario: any){
    await this.db.read(); //se bloquea

    // const usuario = { id: 3, name: "Claudia", email: "claudia@gmail.com"};
    this.db.data.users.push(usuario);
    this.db.write();
    console.log(this.db.data.users);

    return {
      msg: 'Usuario creado',
      data: this.db.data.users
    }
  }

  // create(createUsuarioDto: CreateUsuarioDto) {
  //   return 'This action adds a new usuario';
  // }
  // findAll() {
  //   return `This action returns all usuarios`;
  // }
  // findOne(id: number) {
  //   return `This action returns a #${id} usuario`;
  // }
  // update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
  //   return `This action updates a #${id} usuario`;
  // }
  // remove(id: number) {
  //   return `This action removes a #${id} usuario`;
  // }
}
