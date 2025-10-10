import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { IUser } from './interfaces/IUsuario';
export declare class UsuariosController {
    private readonly usuariosService;
    constructor(usuariosService: UsuariosService);
    getHome(): string;
    getAll(): Promise<IUser[]>;
    findOne(id: string): Promise<IUser>;
    add(usuarioDTO: CreateUsuarioDto): Promise<import("./interfaces/IUsuario").IRespUser>;
    delete(): string;
}
