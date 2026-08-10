import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for frontend connectivity
  app.enableCors();

  // Setup Swagger OpenAPI
  const config = new DocumentBuilder()
    .setTitle('CampusOS Global Student Passport API')
    .setDescription('The identity engine for student passport management.')
    .setVersion('1.0')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 4007;
  await app.listen(port);
  console.log(`[Developer Ecosystem Service] Running on port ${port}`);
}
bootstrap();
