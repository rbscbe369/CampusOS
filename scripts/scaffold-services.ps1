$services = @("auth", "institution", "configuration", "calendar", "faculty", "student", "subject", "resource", "timetable", "examination", "notification", "audit", "ai", "report")
$packageJsonTemplate = @"
{
  "name": "@campusos/{0}",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "nest build",
    "format": "prettier --write `"src/**/*.ts`"",
    "start": "nest start",
    "start:dev": "nest start --watch",
    "lint": "eslint `"{src,apps,libs,test}/**/*.ts`" --fix"
  },
  "dependencies": {
    "@nestjs/common": "^10.0.0",
    "@nestjs/core": "^10.0.0",
    "@nestjs/platform-express": "^10.0.0",
    "reflect-metadata": "^0.2.0",
    "rxjs": "^7.8.1"
  },
  "devDependencies": {
    "@nestjs/cli": "^10.0.0",
    "@nestjs/schematics": "^10.0.0",
    "@types/express": "^4.17.17",
    "@types/node": "^20.3.1",
    "typescript": "^5.1.3"
  }
}
"@

$nestCliTemplate = @"
{
  "collection": "@nestjs/schematics",
  "sourceRoot": "src",
  "compilerOptions": {
    "deleteOutDir": true
  }
}
"@

$tsconfigTemplate = @"
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "module": "CommonJS",
    "declaration": true,
    "removeComments": true,
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true,
    "allowSyntheticDefaultImports": true,
    "target": "ES2021",
    "sourceMap": true,
    "outDir": "./dist",
    "baseUrl": "./"
  }
}
"@

$mainTsTemplate = @"
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  await app.listen(process.env.PORT || 3000);
}
bootstrap();
"@

$appModuleTemplate = @"
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
"@

$appControllerTemplate = @"
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
"@

$appServiceTemplate = @"
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello from CampusOS Microservice!';
  }
}
"@

foreach ($svc in $services) {
    $dir = "services/$svc"
    New-Item -ItemType Directory -Force -Path "$dir/src" | Out-Null
    Set-Content -Path "$dir/package.json" -Value ($packageJsonTemplate.Replace("{0}", $svc))
    Set-Content -Path "$dir/nest-cli.json" -Value $nestCliTemplate
    Set-Content -Path "$dir/tsconfig.json" -Value $tsconfigTemplate
    Set-Content -Path "$dir/src/main.ts" -Value $mainTsTemplate
    Set-Content -Path "$dir/src/app.module.ts" -Value $appModuleTemplate
    Set-Content -Path "$dir/src/app.controller.ts" -Value $appControllerTemplate
    Set-Content -Path "$dir/src/app.service.ts" -Value $appServiceTemplate
}
