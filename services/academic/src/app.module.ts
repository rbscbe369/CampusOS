import { Module } from '@nestjs/common';
import { FacultyModule } from './faculty/faculty.module';
import { StudentModule } from './student/student.module';
import { SubjectModule } from './subject/subject.module';
import { ResourceModule } from './resource/resource.module';

@Module({
  imports: [FacultyModule, StudentModule, SubjectModule, ResourceModule],
})
export class AppModule {}
