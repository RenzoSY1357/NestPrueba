import { AdressDTO } from "./adrees.dto";
export declare class CreateUsuarioDto {
    id: number;
    edad: number;
    name: string;
    email: string;
    telefonos: string[];
    nif: string;
    rol: string;
    esdelMadrid: boolean;
    direcciones: AdressDTO[];
}
