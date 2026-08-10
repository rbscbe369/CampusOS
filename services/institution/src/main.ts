import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for frontend connectivity
  app.enableCors();

  // Setup Swagger OpenAPI
  const config = new DocumentBuilder()
    .setTitle('CampusOS Enterprise Organization Control Center')
    .setDescription('The core API for managing Trusts, Universities, and Campuses.')
    .setVersion('1.0')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // Start service on port 3001
  await app.listen(process.env.PORT || 3001);
}
bootstrap();
