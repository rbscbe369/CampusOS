const fs = require('fs');
const path = require('path');

const prismaPath = path.join(__dirname, '../packages/database/prisma/schema.prisma');
let schema = fs.readFileSync(prismaPath, 'utf-8');

const newModels = `
// ----------------------------------------
// MASTER ACADEMIC DATA ENGINE (PROMPT 006)
// ----------------------------------------

model Faculty {
  id              String    @id @default(uuid())
  institutionId   String    @map("institution_id")
  employeeCode    String    @map("employee_code")
  firstName       String    @map("first_name")
  lastName        String    @map("last_name")
  shortName       String?   @map("short_name")
  email           String
  phone           String?
  gender          String?
  dateOfBirth     DateTime? @map("date_of_birth")
  joiningDate     DateTime? @map("joining_date")
  departmentId    String?   @map("department_id")
  designation     String?
  employmentType  String    @default("FULL_TIME") @map("employment_type")
  qualification   String?
  experience      Int?
  status          String    @default("ACTIVE")
  
  institution     Institution @relation(fields: [institutionId], references: [id])
  department      Department? @relation(fields: [departmentId], references: [id])

  @@unique([institutionId, employeeCode])
  @@map("faculty")
}

model Student {
  id              String    @id @default(uuid())
  institutionId   String    @map("institution_id")
  admissionNumber String    @map("admission_number")
  registerNumber  String?   @map("register_number")
  rollNumber      String?   @map("roll_number")
  firstName       String    @map("first_name")
  lastName        String    @map("last_name")
  email           String?
  phone           String?
  gender          String?
  dateOfBirth     DateTime? @map("date_of_birth")
  bloodGroup      String?   @map("blood_group")
  
  academicYearId  String?   @map("academic_year_id")
  programId       String?   @map("program_id")
  courseId        String?   @map("course_id")
  semesterId      String?   @map("semester_id")
  sectionId       String?   @map("section_id")
  batchId         String?   @map("batch_id")
  
  hostelRequired  Boolean   @default(false) @map("hostel_required")
  transportRequired Boolean @default(false) @map("transport_required")
  status          String    @default("ACTIVE")
  
  institution     Institution @relation(fields: [institutionId], references: [id])
  academicYear    AcademicYear? @relation(fields: [academicYearId], references: [id])
  program         Program?    @relation(fields: [programId], references: [id])
  course          Course?     @relation(fields: [courseId], references: [id])
  semester        Semester?   @relation(fields: [semesterId], references: [id])
  section         Section?    @relation(fields: [sectionId], references: [id])
  batch           Batch?      @relation(fields: [batchId], references: [id])

  parents         ParentGuardian[]

  @@unique([institutionId, admissionNumber])
  @@map("students")
}

model ParentGuardian {
  id              String    @id @default(uuid())
  studentId       String    @map("student_id")
  relationship    String    // FATHER, MOTHER, GUARDIAN
  firstName       String    @map("first_name")
  lastName        String    @map("last_name")
  occupation      String?
  phone           String?
  email           String?
  address         String?
  
  student         Student   @relation(fields: [studentId], references: [id], onDelete: Cascade)

  @@map("parent_guardians")
}

model Subject {
  id              String    @id @default(uuid())
  institutionId   String    @map("institution_id")
  code            String
  name            String
  shortName       String?   @map("short_name")
  credits         Float?
  departmentId    String?   @map("department_id")
  programId       String?   @map("program_id")
  semesterId      String?   @map("semester_id")
  
  isTheory        Boolean   @default(true) @map("is_theory")
  isPractical     Boolean   @default(false) @map("is_practical")
  isLab           Boolean   @default(false) @map("is_lab")
  subjectType     String    @default("CORE") @map("subject_type") // CORE, ELECTIVE
  
  weeklyHours     Int       @default(4) @map("weekly_hours")
  maxClassesPerDay Int      @default(1) @map("max_classes_per_day")
  minClassesPerWeek Int     @default(1) @map("min_classes_per_week")
  doublePeriodRequired Boolean @default(false) @map("double_period_required")
  consecutiveRequired Boolean @default(false) @map("consecutive_required")
  
  status          String    @default("ACTIVE")
  
  institution     Institution @relation(fields: [institutionId], references: [id])
  department      Department? @relation(fields: [departmentId], references: [id])
  program         Program?    @relation(fields: [programId], references: [id])
  semester        Semester?   @relation(fields: [semesterId], references: [id])

  @@unique([institutionId, code])
  @@map("subjects")
}

model Resource {
  id              String    @id @default(uuid())
  institutionId   String    @map("institution_id")
  campusId        String?   @map("campus_id")
  code            String
  name            String
  resourceType    String    @map("resource_type") // CLASSROOM, LAB, SEMINAR_HALL
  capacity        Int       @default(30)
  
  buildingId      String?   @map("building_id")
  floorId         String?   @map("floor_id")
  
  hasProjector    Boolean   @default(false) @map("has_projector")
  hasSmartBoard   Boolean   @default(false) @map("has_smart_board")
  hasInternet     Boolean   @default(false) @map("has_internet")
  hasAC           Boolean   @default(false) @map("has_ac")
  
  status          String    @default("ACTIVE")
  
  institution     Institution @relation(fields: [institutionId], references: [id])
  campus          Campus?     @relation(fields: [campusId], references: [id])
  building        Building?   @relation(fields: [buildingId], references: [id])
  floor           Floor?      @relation(fields: [floorId], references: [id])

  @@unique([institutionId, code])
  @@map("resources")
}
`;

if (!schema.includes('model Faculty')) {
  schema += '\\n' + newModels;
}

// Add back-relations to Institution
const instRelations = `
  faculty           Faculty[]
  students          Student[]
  subjects          Subject[]
  resources         Resource[]
`;

if (schema.includes('model Institution {') && !schema.includes('faculty           Faculty[]')) {
  schema = schema.replace(
    /(model Institution {[^}]+)(}\s*\n)/,
    \`$1  // Academic relations\\n\${instRelations}\\n$2\`
  );
}

const campusRelations = `
  resources         Resource[]
`;
if (schema.includes('model Campus {') && !schema.includes('resources         Resource[]')) {
  schema = schema.replace(
    /(model Campus {[^}]+)(}\s*\n)/,
    \`$1  // Academic relations\\n\${campusRelations}\\n$2\`
  );
}

const bldgRelations = `
  resources         Resource[]
`;
if (schema.includes('model Building {') && !schema.includes('resources         Resource[]')) {
  schema = schema.replace(
    /(model Building {[^}]+)(}\s*\n)/,
    \`$1  // Academic relations\\n\${bldgRelations}\\n$2\`
  );
}

const floorRelations = `
  resources         Resource[]
`;
if (schema.includes('model Floor {') && !schema.includes('resources         Resource[]')) {
  schema = schema.replace(
    /(model Floor {[^}]+)(}\s*\n)/,
    \`$1  // Academic relations\\n\${floorRelations}\\n$2\`
  );
}

const deptRelations = `
  faculty           Faculty[]
  subjects          Subject[]
`;
if (schema.includes('model Department {') && !schema.includes('faculty           Faculty[]')) {
  schema = schema.replace(
    /(model Department {[^}]+)(}\s*\n)/,
    \`$1  // Academic relations\\n\${deptRelations}\\n$2\`
  );
}

const progRelations = `
  students          Student[]
  subjects          Subject[]
`;
if (schema.includes('model Program {') && !schema.includes('students          Student[]')) {
  schema = schema.replace(
    /(model Program {[^}]+)(}\s*\n)/,
    \`$1  // Academic relations\\n\${progRelations}\\n$2\`
  );
}

const courseRelations = `
  students          Student[]
`;
if (schema.includes('model Course {') && !schema.includes('students          Student[]')) {
  schema = schema.replace(
    /(model Course {[^}]+)(}\s*\n)/,
    \`$1  // Academic relations\\n\${courseRelations}\\n$2\`
  );
}

const semRelations = `
  students          Student[]
  subjects          Subject[]
`;
if (schema.includes('model Semester {') && !schema.includes('students          Student[]')) {
  schema = schema.replace(
    /(model Semester {[^}]+)(}\s*\n)/,
    \`$1  // Academic relations\\n\${semRelations}\\n$2\`
  );
}

const secRelations = `
  students          Student[]
`;
if (schema.includes('model Section {') && !schema.includes('students          Student[]')) {
  schema = schema.replace(
    /(model Section {[^}]+)(}\s*\n)/,
    \`$1  // Academic relations\\n\${secRelations}\\n$2\`
  );
}

const yearRelations = `
  students          Student[]
`;
if (schema.includes('model AcademicYear {') && !schema.includes('students          Student[]')) {
  schema = schema.replace(
    /(model AcademicYear {[^}]+)(}\s*\n)/,
    \`$1  // Academic relations\\n\${yearRelations}\\n$2\`
  );
}

const batchRelations = `
  students          Student[]
`;
if (schema.includes('model Batch {') && !schema.includes('students          Student[]')) {
  schema = schema.replace(
    /(model Batch {[^}]+)(}\s*\n)/,
    \`$1  // Academic relations\\n\${batchRelations}\\n$2\`
  );
}

fs.writeFileSync(prismaPath, schema);
console.log('Successfully updated schema with Phase 4 (Prompt 006) models.');
