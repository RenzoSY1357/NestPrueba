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
exports.CreateUsuarioDto = void 0;
const class_validator_1 = require("class-validator");
const adrees_dto_1 = require("./adrees.dto");
const class_transformer_1 = require("class-transformer");
const roles = ['administrador', 'usuario', 'invitado'];
class CreateUsuarioDto {
    id;
    edad;
    name;
    email;
    telefonos;
    nif;
    rol;
    esdelMadrid;
    direcciones;
}
exports.CreateUsuarioDto = CreateUsuarioDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", Number)
], CreateUsuarioDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'La edad es un entero' }),
    (0, class_validator_1.Min)(18, { message: 'La edad minima es 18 años' }),
    (0, class_validator_1.Max)(58, { message: 'La edad maxima es 58 años' }),
    __metadata("design:type", Number)
], CreateUsuarioDto.prototype, "edad", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MinLength)(5, { message: "Minimo 5 caracteres" }),
    (0, class_validator_1.MaxLength)(40, { message: "Nombre mínimo 5 caracteres" }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateUsuarioDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateUsuarioDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(2, { message: "Debe tener al menos 2 telefonos" }),
    (0, class_validator_1.ArrayMaxSize)(3, { message: "Puede tener como maximo 3 telefonos" }),
    __metadata("design:type", Array)
], CreateUsuarioDto.prototype, "telefonos", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\d{8}[A-Z]$/, { message: "El nif, no es correcto" }),
    __metadata("design:type", String)
], CreateUsuarioDto.prototype, "nif", void 0);
__decorate([
    (0, class_validator_1.IsIn)(roles, { message: `El rol debe ser uno de los siguientes: ${roles}` }),
    __metadata("design:type", String)
], CreateUsuarioDto.prototype, "rol", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateUsuarioDto.prototype, "esdelMadrid", void 0);
__decorate([
    (0, class_validator_1.ArrayMinSize)(3, { message: "Debe tener al menos 3 direcciones" }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => adrees_dto_1.AdressDTO),
    __metadata("design:type", Array)
], CreateUsuarioDto.prototype, "direcciones", void 0);
//# sourceMappingURL=create-usuario.dto.js.map