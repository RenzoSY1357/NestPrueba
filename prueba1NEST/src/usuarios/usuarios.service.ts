import { Injectable } from '@nestjs/common';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import { IRespUser, IUser } from './interfaces/IUsuario';


type Data = { users: IUser[] }
@Injectable()
export class UsuariosService {

  private db: Low<Data>;
  constructor(){
    const adaptador = new JSONFile<Data>('src/db/db.json');
    this.db = new Low<Data>(adaptador, { users: []});
  }

  async findOne(id: string): Promise<IUser>{
    const data = await this.db.read(); //se bloquea
    const usuario = this.db.data.users.find(usuario => usuario.id == parseInt(id));
    if (!usuario) {
      throw new Error(`Usuario con id ${id} no encontrado`);
    }
    return usuario;
  }

  async findAll():Promise<IUser[]>{
    const data = await this.db.read(); //se bloquea
    return this.db.data.users;
  }

  async new(usuario: IUser):Promise<IRespUser>{
    console.log(usuario);
    await this.db.read(); //se bloquea

    // const usuario = { id: 3, name: "Claudia", email: "claudia@gmail.com"};
    this.db.data.users.push(usuario);
    await this.db.write();
    console.log(this.db.data.users);

    return {
      status: true,
      code: 200,
      msg: 'Usuario creado',
      data: usuario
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
