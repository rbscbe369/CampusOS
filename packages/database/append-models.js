const fs = require('fs');
const path = require('path');

const schemaPath = path.join(__dirname, 'prisma', 'schema.prisma');
let schema = fs.readFileSync(schemaPath, 'utf8');

const financeModels = `
// ==========================================
// FINANCE & BILLING MODULE
// ==========================================

model FeeTemplate {
  id            String  @id @default(uuid())
  institutionId String  @map("institution_id")
  code          String
  name          String
  description   String?
  feeType       String  @map("fee_type") // e.g., TUITION, LIBRARY, LAB, TRANSPORT, HOSTEL
  status        String  @default("ACTIVE") // ACTIVE, INACTIVE

  institution  Institution   @relation(fields: [institutionId], references: [id])
  feeStructures FeeStructure[]

  @@unique([institutionId, code])
  @@map("fee_templates")
}

model FeeStructure {
  id             String @id @default(uuid())
  feeTemplateId  String @map("fee_template_id")
  academicYearId String @map("academic_year_id")
  programId      String? @map("program_id") // Optional, if fee applies to specific program
  amount         Float

  feeTemplate  FeeTemplate  @relation(fields: [feeTemplateId], references: [id])
  academicYear AcademicYear @relation(fields: [academicYearId], references: [id])
  program      Program?     @relation(fields: [programId], references: [id])
  invoices     Invoice[]

  @@map("fee_structures")
}

model Invoice {
  id             String   @id @default(uuid())
  studentId      String   @map("student_id")
  feeStructureId String   @map("fee_structure_id")
  invoiceNumber  String   @unique @map("invoice_number")
  issueDate      DateTime @map("issue_date")
  dueDate        DateTime @map("due_date")
  totalAmount    Float    @map("total_amount")
  amountPaid     Float    @default(0) @map("amount_paid")
  status         String   @default("PENDING") // PENDING, PARTIAL, PAID, CANCELLED

  student      Student        @relation(fields: [studentId], references: [id])
  feeStructure FeeStructure   @relation(fields: [feeStructureId], references: [id])
  transactions PaymentTransaction[]

  @@map("invoices")
}

model PaymentTransaction {
  id            String   @id @default(uuid())
  invoiceId     String   @map("invoice_id")
  transactionId String   @unique @map("transaction_id")
  amount        Float
  paymentDate   DateTime @default(now()) @map("payment_date")
  paymentMethod String   @map("payment_method") // CREDIT_CARD, BANK_TRANSFER, CASH
  status        String   @default("SUCCESS") // SUCCESS, FAILED, PENDING

  invoice Invoice @relation(fields: [invoiceId], references: [id])

  @@map("payment_transactions")
}
`;

if (!schema.includes('model FeeTemplate')) {
  fs.appendFileSync(schemaPath, financeModels);
  console.log('Finance models appended.');
} else {
  console.log('Finance models already exist.');
}
