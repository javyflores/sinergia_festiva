import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsuariosService } from '../usuarios/usuarios.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usuariosService: UsuariosService,
    private jwtService: JwtService
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const usuario = await this.usuariosService.findByEmailWithPassword(email);
    if (usuario && await bcrypt.compare(pass, usuario.hash_contrasena)) {
      const { hash_contrasena, ...result } = usuario;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { 
      email: user.correo_electronico, 
      sub: user.id, 
      agenciaId: user.id_agencia,
      rol: user.id_rol 
    };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        nombre: user.nombre,
        agencia: user.id_agencia
      }
    };
  }
}