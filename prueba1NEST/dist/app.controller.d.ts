import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getHello(): string;
    getUsuarios(): any;
    getNuevoUsuario(): any;
    getEliminarUsuario(): any;
    getModificarUsuario(): any;
    newProducto(): any;
    newCategoria(): any;
}
