
//Define la estructura de datos de un objeto usuario
//Interfaces --> a las estructuras de datos que se transmiten por la red
//tipos -->, define estructuras de datos internas o esquemas de datos
//datos --> valida estructuras de datos que se reciben desde la red
export interface IUsers {
    id: number;
    name: string;
    email: string;
    edad: number;
}

type TUsers = {
    id: number;
    name: string;
    email: string;
}
