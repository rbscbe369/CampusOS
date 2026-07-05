import { Module } from '@nestjs/common';\nimport { InstitutionModule } from './institution/institution.module';\nimport { CampusModule } from './campus/campus.module';\nimport { BuildingModule } from './building/building.module';\nimport { FloorModule } from './floor/floor.module';\nimport { DepartmentModule } from './department/department.module';\nimport { ProgramModule } from './program/program.module';\nimport { CourseModule } from './course/course.module';\nimport { AcademicYearModule } from './academicyear/academicyear.module';\nimport { SemesterModule } from './semester/semester.module';\nimport { SectionModule } from './section/section.module';\nimport { BatchModule } from './batch/batch.module';

@Module({
  imports: [InstitutionModule, CampusModule, BuildingModule, FloorModule, DepartmentModule, ProgramModule, CourseModule, AcademicYearModule, SemesterModule, SectionModule, BatchModule],
})
export class AppModule {}
