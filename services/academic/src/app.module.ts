import { Module } from '@nestjs/common';\nimport { FacultyModule } from './faculty/faculty.module';\nimport { StudentModule } from './student/student.module';\nimport { SubjectModule } from './subject/subject.module';\nimport { ResourceModule } from './resource/resource.module';

@Module({
  imports: [FacultyModule, StudentModule, SubjectModule, ResourceModule],
})
export class AppModule {}
