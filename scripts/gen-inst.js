const fs = require('fs');
const path = require('path');

const entities = [
  { name: 'Campus', model: 'campus' },
  { name: 'Building', model: 'building' },
  { name: 'Floor', model: 'floor' },
  { name: 'Department', model: 'department' },
  { name: 'Program', model: 'program' },
  { name: 'Course', model: 'course' },
  { name: 'AcademicYear', model: 'academicYear' },
  { name: 'Semester', model: 'semester' },
  { name: 'Section', model: 'section' },
  { name: 'Batch', model: 'batch' }
];

const srcDir = path.join(__dirname, '../services/institution/src');

let appImports = [
  "import { Module } from '@nestjs/common';",
  "import { InstitutionModule } from './institution/institution.module';"
];
let modulesList = ['InstitutionModule'];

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
    return this.prisma.${ent.model}.findMany({ where: { deletedAt: null } });
  }

  async findOne(id: string) {
    const res = await this.prisma.${ent.model}.findUnique({ where: { id } });
    if (!res || res.deletedAt) throw new NotFoundException('${ent.name} not found');
    return res;
  }

  async update(id: string, data: any) {
    return this.prisma.${ent.model}.update({ where: { id }, data });
  }

  async softDelete(id: string) {
    return this.prisma.${ent.model}.update({
      where: { id },
      data: { deletedAt: new Date(), status: 'INACTIVE' }
    });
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
    const data = await this.service.softDelete(id);
    return { success: true, message: '${ent.name} archived', data, meta: {} };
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

const appModule = `${appImports.join('\\n')}

@Module({
  imports: [${modulesList.join(', ')}],
})
export class AppModule {}
`;

fs.writeFileSync(path.join(srcDir, 'app.module.ts'), appModule);
console.log('Successfully generated institution models');
