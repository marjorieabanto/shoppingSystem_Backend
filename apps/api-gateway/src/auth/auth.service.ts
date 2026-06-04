import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from '@app/common';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async login(dto: LoginDto) {
    if (dto.username !== 'admin' || dto.password !== '123456') {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    const payload = {
      sub: 1,
      username: dto.username,
      role: 'ADMIN',
    };

    return {
      accessToken: await this.jwtService.signAsync(payload),
      tokenType: 'Bearer',
      expiresIn: '30m',
    };
  }
}