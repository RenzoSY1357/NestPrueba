import { UsuariosService } from './usuarios.service';
export declare class UsuariosController {
    private readonly usuariosService;
    constructor(usuariosService: UsuariosService);
    getHome(): string;
    getAll(): Promise<any>;
    add(usuario: any): Promise<{
        msg: string;
        data: any;
    }>;
    delete(): string;
}
