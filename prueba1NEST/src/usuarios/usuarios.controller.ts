import { Controller,  Get,  Post,  Body, BadRequestException, Param, ParseUUIDPipe,} from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
// import type { IUser } from './interfaces/IUsuario';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { IUser } from './interfaces/IUsuario';


@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get() /* endpoint raiz -- home */
  getHome() {
    return 'home de usuarios';
  }

  @Get('all') /* endpoint raiz */
  getAll() {
    return this.usuariosService.findAll();
  }

  //Se le pasa el $id por Get y se devuelve ese producto (objeto)
  // ---> select * from productos w here $id = productos.id
  @Get(':id')
  findOne(@Param ('id', new ParseUUIDPipe({version: '4'})) id: string){ //ParseUUIDPipe: verifica que ese id es un UUID
    console.log(id);
    return this.usuariosService.findOne(id);
  }

  //Metodos ENDPOINT -> ya que, tiene un DECORADOR, get, post, put, delete...
  @Post('new')
  add(@Body() usuarioDTO: CreateUsuarioDto){
    return this.usuariosService.new(usuarioDTO)

  }

  // Esto es un metodo interno para borrar usuarios., NO es ENDPOINT
  delete(){
    return 'borrado de usuarios'
  }




  /*
  add(@Body() usuario: IUser) { //--El decorador @Body lo hace automaticamente, lo de abajo
    // el @Body, lo que va a hacer es extraer los datos de las peticiones POST, y los almacena en la variable usuario
    //--> En express por ejemplo, no existe el decorador body, tienes que extraer manualmente los datos del body de mi (REQUEST)
    // y luego tienes que validar los datos --> ejemplo: que el email este oK

    let esNumber: Boolean = true;
    let esmayor18: Boolean = true;
    let msgerror: String[] = [];

    console.log(usuario.email, usuario.edad);

    if (typeof usuario.edad !== 'number'){
      esNumber = false;
      msgerror.push('La edad debe ser un numero');
    }

    if(usuario.edad < 18){
      esmayor18 = false;
      msgerror.push('y La edad debe ser un numero');
    }

    if (!esNumber || !esmayor18){
      throw new BadRequestException({
        succes: false,
        message: msgerror
      })
    }

    console.log('Usuario recibido', usuario);

    // La primera funcion del controlador, es extraer los datos del body(las peticiones POST)
    // o parametros (las peticiones GET) de mi REQUEST
    // return this.usuariosService.new(usuario);

    //*  Basicamente el controlador le pasa el body a un middleware
  }

  */

  // @Post()
  // create(@Body() createUsuarioDto: CreateUsuarioDto) {
  //   return this.usuariosService.create(createUsuarioDto);
  // }

  // @Get()
  // findAll() {
  //   return this.usuariosService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.usuariosService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateUsuarioDto: UpdateUsuarioDto) {
  //   return this.usuariosService.update(+id, updateUsuarioDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.usuariosService.remove(+id);
  // }
}
