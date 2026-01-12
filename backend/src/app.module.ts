import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AgenciasModule } from './agencias/agencias.module';
import { RolesModule } from './roles/roles.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { AuthModule } from './auth/auth.module';
import { ServiciosModule } from './servicios/servicios.module';
import { InventarioModule } from './inventario/inventario.module';
import { EventosModule } from './eventos/eventos.module';
import { LogisticaModule } from './logistica/logistica.module';
import { PagosModule } from './pagos/pagos.module';
import { ReportesModule } from './reportes/reportes.module';

@Module({
  imports: [
    // Carga el archivo .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // Configura la conexión a PostgreSQL
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DATABASE_HOST'),
        port: configService.get<number>('DATABASE_PORT'),
        username: configService.get<string>('DATABASE_USERNAME'),
        password: configService.get<string>('DATABASE_PASSWORD'),
        database: configService.get<string>('DATABASE_NAME'),
        // Desactivamos synchronize porque ya creamos las tablas manualmente por SQL
        synchronize: false, 
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    AgenciasModule,
    RolesModule,
    UsuariosModule,
    AuthModule,
    ServiciosModule,
    InventarioModule,
    EventosModule,
    LogisticaModule,
    PagosModule,
    ReportesModule,
  ],
  controllers: [AppController],
  providers: [AppService],

})
export class AppModule {}