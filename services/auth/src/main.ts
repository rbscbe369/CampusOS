import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS
  app.enableCors();

  // Setup Swagger OpenAPI
  const config = new DocumentBuilder()
    .setTitle('CampusOS Authentication Gateway')
    .setDescription('Identity provider and API Gateway for CampusOS.')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // Start service on port 3003
  await app.listen(process.env.PORT || 3003);
}
bootstrap();
