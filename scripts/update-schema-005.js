const fs = require('fs');
const path = require('path');

const prismaPath = path.join(__dirname, '../packages/database/prisma/schema.prisma');
let schema = fs.readFileSync(prismaPath, 'utf-8');

const newModels = `
// ----------------------------------------
// CONFIGURATION ENGINE (PROMPT 005)
// ----------------------------------------

model ConfigurationCategory {
  id              String    @id @default(uuid())
  code            String    @unique // e.g. ACADEMIC, TIMETABLE
  name            String
  description     String?
  
  groups          ConfigurationGroup[]

  @@map("configuration_categories")
}

model ConfigurationGroup {
  id              String    @id @default(uuid())
  categoryId      String    @map("category_id")
  code            String    @unique
  name            String
  
  category        ConfigurationCategory @relation(fields: [categoryId], references: [id])
  items           ConfigurationItem[]

  @@map("configuration_groups")
}

model ConfigurationItem {
  id              String    @id @default(uuid())
  institutionId   String    @map("institution_id")
  groupId         String    @map("group_id")
  key             String
  displayName     String    @map("display_name")
  description     String?
  valueType       String    @map("value_type") // String, Number, Boolean, JSON, Date, Enum
  defaultValue    String?   @map("default_value")
  currentValue    String?   @map("current_value")
  validationRules Json?     @map("validation_rules")
  jsonSchema      Json?     @map("json_schema")
  isEditable      Boolean   @default(true) @map("is_editable")
  
  // Scopes
  campusId        String?   @map("campus_id")
  moduleScope     String?   @map("module_scope")
  
  // Audit & Versioning
  version         Int       @default(1)
  createdAt       DateTime  @default(now()) @map("created_at")
  updatedAt       DateTime  @updatedAt @map("updated_at")
  updatedBy       String?   @map("updated_by")

  institution     Institution @relation(fields: [institutionId], references: [id])
  group           ConfigurationGroup @relation(fields: [groupId], references: [id])
  campus          Campus?     @relation(fields: [campusId], references: [id])

  @@unique([institutionId, key])
  @@map("configuration_items")
}

model WorkingPattern {
  id              String    @id @default(uuid())
  institutionId   String    @map("institution_id")
  name            String
  patternType     String    @map("pattern_type") // e.g. MONDAY_FRIDAY, CUSTOM
  isDefault       Boolean   @default(false) @map("is_default")
  config          Json      // Detailed config for alternate saturdays, rotating weeks
  
  institution     Institution @relation(fields: [institutionId], references: [id])

  @@map("working_patterns")
}

model Shift {
  id              String    @id @default(uuid())
  institutionId   String    @map("institution_id")
  code            String
  name            String
  startTime       String    @map("start_time") // HH:MM
  endTime         String    @map("end_time")   // HH:MM
  orderIndex      Int       @default(0) @map("order_index")
  status          String    @default("ACTIVE")
  
  institution     Institution @relation(fields: [institutionId], references: [id])
  timeBlocks      TimeBlock[]

  @@unique([institutionId, code])
  @@map("shifts")
}

model TimeBlock {
  id              String    @id @default(uuid())
  shiftId         String    @map("shift_id")
  sequence        Int
  blockType       String    @map("block_type") // TEACHING, BREAK, LUNCH, ASSEMBLY
  startTime       String    @map("start_time")
  endTime         String    @map("end_time")
  durationMinutes Int       @map("duration_minutes")
  displayName     String    @map("display_name")
  
  shift           Shift     @relation(fields: [shiftId], references: [id], onDelete: Cascade)

  @@map("time_blocks")
}

model CalendarEvent {
  id              String    @id @default(uuid())
  institutionId   String    @map("institution_id")
  date            DateTime
  eventType       String    @map("event_type") // WORKING_DAY, HOLIDAY, EXAM, etc.
  title           String?
  description     String?
  isFullDay       Boolean   @default(true) @map("is_full_day")
  
  institution     Institution @relation(fields: [institutionId], references: [id])

  @@map("calendar_events")
}

model RuleCategory {
  id              String    @id @default(uuid())
  code            String    @unique
  name            String
  
  rules           Rule[]

  @@map("rule_categories")
}

model Rule {
  id              String    @id @default(uuid())
  institutionId   String    @map("institution_id")
  categoryId      String    @map("category_id")
  name            String
  description     String?
  priority        Int       @default(0)
  status          String    @default("ACTIVE")
  version         Int       @default(1)
  
  category        RuleCategory @relation(fields: [categoryId], references: [id])
  institution     Institution  @relation(fields: [institutionId], references: [id])
  conditions      RuleCondition[]
  actions         RuleAction[]

  @@map("rules")
}

model RuleCondition {
  id              String    @id @default(uuid())
  ruleId          String    @map("rule_id")
  field           String
  operator        String
  value           String
  
  rule            Rule      @relation(fields: [ruleId], references: [id], onDelete: Cascade)

  @@map("rule_conditions")
}

model RuleAction {
  id              String    @id @default(uuid())
  ruleId          String    @map("rule_id")
  actionType      String    @map("action_type") // REJECT, WARN, ALLOW, NOTIFY
  message         String?
  
  rule            Rule      @relation(fields: [ruleId], references: [id], onDelete: Cascade)

  @@map("rule_actions")
}
`;

if (!schema.includes('model ConfigurationItem')) {
  schema += '\\n' + newModels;
}

if (!schema.includes('configItems       ConfigurationItem[]')) {
  const insertIndex = schema.indexOf('@@map("institutions")');
  if (insertIndex > -1) {
    const toInsert = `  configItems       ConfigurationItem[]
  workingPatterns   WorkingPattern[]
  shifts            Shift[]
  calendarEvents    CalendarEvent[]
  rules             Rule[]
`;
    schema = schema.substring(0, insertIndex) + toInsert + '\\n  ' + schema.substring(insertIndex);
  }
}

if (!schema.includes('configItems       ConfigurationItem[]') && schema.includes('@@map("campuses")')) {
  const insertIndex2 = schema.indexOf('@@map("campuses")');
  if (insertIndex2 > -1) {
    const toInsert2 = `  configItems       ConfigurationItem[]`;
    schema = schema.substring(0, insertIndex2) + toInsert2 + '\\n  ' + schema.substring(insertIndex2);
  }
}

fs.writeFileSync(prismaPath, schema);
console.log('Successfully updated schema with Phase 3 models.');
