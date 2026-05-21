import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config'; // Config paketlerini ekledik
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';

@Module({
  imports: [
    // register yerine registerAsync kullanıyoruz
    JwtModule.registerAsync({
      imports: [ConfigModule], // Önce ConfigModule yüklensin
      inject: [ConfigService], // ConfigService'i içeri enjekte et
      useFactory: async (configService: ConfigService) => ({
        global: true,
        secret: configService.get<string>('JWT_SECRET'), // Şifreyi artık Config üzerinden güvenle alıyoruz
        signOptions: { expiresIn: '1d' },
      }),
    }),
  ],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}