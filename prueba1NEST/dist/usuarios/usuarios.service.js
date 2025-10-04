"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuariosService = void 0;
const common_1 = require("@nestjs/common");
const lowdb_1 = require("lowdb");
const node_1 = require("lowdb/node");
let UsuariosService = class UsuariosService {
    db;
    constructor() {
        const adaptador = new node_1.JSONFile('src/db/db.json');
        this.db = new lowdb_1.Low(adaptador, { usuarios: [] });
    }
    async findAll() {
        await this.db.read();
        return this.db.data.users;
    }
    async new(usuario) {
        await this.db.read();
        this.db.data.users.push(usuario);
        this.db.write();
        console.log(this.db.data.users);
        return {
            msg: 'Usuario creado',
            data: this.db.data.users
        };
    }
};
exports.UsuariosService = UsuariosService;
exports.UsuariosService = UsuariosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], UsuariosService);
//# sourceMappingURL=usuarios.service.js.map