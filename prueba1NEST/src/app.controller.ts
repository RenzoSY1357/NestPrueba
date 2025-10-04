import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  //* Al parecer tenemos que crear un controlador para cada tabla de la base de datos

  @Get('/')
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/listausuarios')
  getUsuarios(): any {
    return [
      { id: 1, nombre: 'Juan', apellido: 'Perez' },
      { id: 2, nombre: 'Ana', apellido: 'Saenz' },
    ];
  }

  //Añadir endpoit - Añadir usuario, eliminar usuario, modificar usuario

  @Get('/AñadirUsuario')
  getNuevoUsuario(): any {
    return 'Insertar nuevo usuario';
  }

  @Get('/EliminarUsuario')
  getEliminarUsuario(): any {
    return 'Eliminar usuario';
  }

  @Get('/ModificarUsuario')
  getModificarUsuario(): any {
    return 'Eliminar usuario';
  }

  /** PRODUCTOS **/
  @Get('/productosNew')
  newProducto(): any {
    return 'Mostrar formulario nuevo producto';
  }

  /** CATEGORIAS **/
  @Get('/categoriaNew')
  newCategoria(): any {
    return 'Mostrar formulario categorias';
  }
}
