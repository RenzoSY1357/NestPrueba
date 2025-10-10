import { ArrayMaxSize, ArrayMinSize, IsArray, IsBoolean, IsIn, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Matches, Max, MaxLength, Min, MinLength, ValidateNested } from "class-validator";
import { AdressDTO } from "./adrees.dto";
import { Type } from "class-transformer";

const roles: string[] = ['administrador', 'usuario', 'invitado'];

export class CreateUsuarioDto {

    // La edad esta comprendida entre 18 y 55
    @IsUUID() //ES UN IDENTIFICADOR UNICO UNIVERSAL (Universal Unique IDentifier)
    id: number;

    @IsInt({message: 'La edad es un entero'})/* funcion externa que valida que es un numero */
    @Min(18, {message: 'La edad minima es 18 años'})
    @Max(58, {message: 'La edad maxima es 58 años'})
    edad: number;

    @IsOptional()
    @MinLength(5, {message: "Minimo 5 caracteres"})
    @MaxLength(40, {message: "Nombre mínimo 5 caracteres"})
    @IsString()
    name: string;

    @IsString()
    email: string;

    @IsOptional()
    @IsArray()
    @ArrayMinSize(2, {message: "Debe tener al menos 2 telefonos"})
    @ArrayMaxSize(3, {message: "Puede tener como maximo 3 telefonos"})
    telefonos: string[];

    @IsOptional()
    @IsString()
    @Matches(/^\d{8}[A-Z]$/, {message: "El nif, no es correcto"})
    nif: string;
    // --> Expresiones regulares para asignar numero de telefono +34 (9[x/xx])

    @IsIn(roles, {message: `El rol debe ser uno de los siguientes: ${roles}`})
    rol: string;

    @IsOptional()
    @IsBoolean()
    esdelMadrid: boolean; //true o false

    @ArrayMinSize(3, {message: "Debe tener al menos 3 direcciones"})
    @ValidateNested({each: true}) // valida al deteo cada objeto direccion que le pase
    @Type(()=> AdressDTO)  // Y le dice que el campo es adressDTO
    direcciones: AdressDTO[]; // Un array de AdressDTO

}
