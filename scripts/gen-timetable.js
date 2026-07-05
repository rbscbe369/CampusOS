const fs = require('fs');
const path = require('path');

function generateService(baseDir, entities) {
  const srcDir = path.join(baseDir, 'src');
  if (!fs.existsSync(srcDir)) fs.mkdirSync(srcDir, { recursive: true });

  let appImports = [
    "import { Module } from '@nestjs/common';"
  ];
  let modulesList = [];

  entities.forEach(ent => {
    const lower = ent.name.toLowerCase(); // folder name
    const dir = path.join(srcDir, lower);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    appImports.push(`import { ${ent.name}Module } from './${lower}/${lower}.module';`);
    modulesList.push(`${ent.name}Module`);

    const service = `import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class ${ent.name}Service {
  private prisma = new PrismaClient();

  async create(data: any) {
    return this.prisma.${ent.model}.create({ data });
  }

  async findAll() {
    return this.prisma.${ent.model}.findMany();
  }

  async findOne(id: string) {
    const res = await this.prisma.${ent.model}.findUnique({ where: { id } });
    if (!res) throw new NotFoundException('${ent.name} not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.${ent.model}.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.${ent.model}.delete({ where: { id } });
  }
}
`;
    fs.writeFileSync(path.join(dir, `${lower}.service.ts`), service);

    const controller = `import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { ${ent.name}Service } from './${lower}.service';

@Controller('api/v1/${lower}s')
export class ${ent.name}Controller {
  constructor(private readonly service: ${ent.name}Service) {}

  @Post()
  async create(@Body() dto: any) {
    const data = await this.service.create(dto);
    return { success: true, message: '${ent.name} created', data, meta: {} };
  }

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return { success: true, message: '${ent.name} retrieved', data, meta: {} };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.service.findOne(id);
    return { success: true, message: '${ent.name} retrieved', data, meta: {} };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const data = await this.service.update(id, dto);
    return { success: true, message: '${ent.name} updated', data, meta: {} };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const data = await this.service.delete(id);
    return { success: true, message: '${ent.name} deleted', data, meta: {} };
  }
}
`;
    fs.writeFileSync(path.join(dir, `${lower}.controller.ts`), controller);

    const moduleDef = `import { Module } from '@nestjs/common';
import { ${ent.name}Service } from './${lower}.service';
import { ${ent.name}Controller } from './${lower}.controller';

@Module({
  controllers: [${ent.name}Controller],
  providers: [${ent.name}Service],
  exports: [${ent.name}Service]
})
export class ${ent.name}Module {}
`;
    fs.writeFileSync(path.join(dir, `${lower}.module.ts`), moduleDef);
  });
  
  // Custom engine folders for Prompt 007
  const engineDirs = ['constraint-engine', 'conflict-engine', 'scheduling-engine'];
  engineDirs.forEach(eDir => {
    const p = path.join(srcDir, eDir);
    if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
    fs.writeFileSync(path.join(p, 'index.ts'), `// Implementation stub for ${eDir}\nexport {};`);
  });

  const appModule = `${appImports.join('\\n')}

@Module({
  imports: [${modulesList.join(', ')}],
})
export class AppModule {}
`;

  fs.writeFileSync(path.join(srcDir, 'app.module.ts'), appModule);
  
  const pkg = {
    "name": "@campusos/timetable",
    "version": "1.0.0",
    "private": true,
    "scripts": {
      "build": "nest build",
      "start": "nest start",
      "start:dev": "nest start --watch"
    },
    "dependencies": {
      "@campusos/database": "workspace:*",
      "@campusos/types": "workspace:*",
      "@nestjs/common": "^10.0.0",
      "@nestjs/core": "^10.0.0",
      "@nestjs/platform-express": "^10.0.0",
      "reflect-metadata": "^0.2.0",
      "rxjs": "^7.8.1"
    },
    "devDependencies": {
      "@nestjs/cli": "^10.0.0",
      "@types/node": "^20.3.1",
      "typescript": "^5.1.3"
    }
  };
  fs.writeFileSync(path.join(baseDir, 'package.json'), JSON.stringify(pkg, null, 2));
}

const timetableEntities = [
  { name: 'Timetable', model: 'timetable' },
  { name: 'TimetableVersion', model: 'timetableVersion' },
  { name: 'TimetableSlot', model: 'timetableSlot' },
  { name: 'TimetableConflict', model: 'timetableConflict' }
];

generateService(path.join(__dirname, '../services/timetable'), timetableEntities);
console.log('Successfully generated timetable module');
