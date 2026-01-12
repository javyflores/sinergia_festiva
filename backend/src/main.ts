import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  
  // Habilitar CORS para que el frontend pueda conectarse luego
  app.enableCors({
    origin: 'http://localhost:5173', // La URL de tu Vite
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });


  const port = configService.get('PORT') || 3000;
  await app.listen(port);
  console.log(`🚀 SFC Backend corriendo en: http://localhost:${port}`);
}
bootstrap();