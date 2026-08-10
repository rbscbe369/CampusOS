import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@campusos/database';

@Injectable()
export class BuilderService {
  private prisma = new PrismaClient();

  // -------------------------
  // DEPLOY CUSTOM APP (META-SCHEMA)
  // -------------------------
  async deployApp(data: { name: string, slug: string, fields: any[] }) {
    // 1. Create the App Meta
    const app = await this.prisma.customApp.create({
      data: {
        name: data.name,
        slug: data.slug,
        icon: 'layers'
      }
    });

    // 2. Create the Custom Model (Table)
    const model = await this.prisma.customModel.create({
      data: {
        appId: app.id,
        name: `${data.name} Data`,
        tableName: `custom_${data.slug.replace(/-/g, '_')}`
      }
    });

    // 3. Define the Schema Columns
    const fieldPromises = data.fields.map(f => 
      this.prisma.customField.create({
        data: {
          modelId: model.id,
          fieldName: f.name,
          fieldType: f.type,
          isRequired: f.required
        }
      })
    );
    await Promise.all(fieldPromises);

    return { success: true, message: `Successfully compiled and deployed custom app: ${data.name}`, app };
  }

  // -------------------------
  // GET ALL DEPLOYED APPS
  // -------------------------
  async getApps() {
    return this.prisma.customApp.findMany({
      include: {
        models: {
          include: {
            fields: true,
            records: true
          }
        }
      }
    });
  }

  // -------------------------
  // DYNAMIC CRUD ENGINE
  // -------------------------
  async insertRecord(modelId: string, payload: any) {
    const model = await this.prisma.customModel.findUnique({
      where: { id: modelId },
      include: { fields: true }
    });
    if (!model) throw new NotFoundException('Model not found');

    // MOCK VALIDATION: In production, we would validate `payload` against `model.fields` here

    const record = await this.prisma.customRecord.create({
      data: {
        modelId,
        payload
      }
    });

    return { success: true, message: 'Record saved successfully.', record };
  }
}
