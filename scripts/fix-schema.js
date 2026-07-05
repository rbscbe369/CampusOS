const fs = require('fs');
const path = require('path');

const prismaPath = path.join(__dirname, '../packages/database/prisma/schema.prisma');
let schema = fs.readFileSync(prismaPath, 'utf-8');

// Function to add a relation safely to a model
function addRelationToModel(schemaStr, modelName, relationString) {
  const modelRegex = new RegExp(`(model ${modelName} \\{[^}]*)(})`, 'g');
  return schemaStr.replace(modelRegex, (match, p1, p2) => {
    // If it already has this exact field, skip
    const fieldName = relationString.trim().split(/\s+/)[0];
    const fieldRegex = new RegExp(`^\\s*${fieldName}\\s+`, 'm');
    if (fieldRegex.test(p1)) {
      // It exists, maybe multiple times? Let's clean up duplicates of the same field if we want, but for now just skip adding.
      return match;
    }
    return `${p1}  ${relationString}\n${p2}`;
  });
}

// Function to clean up duplicate fields in a model
function cleanDuplicateFields(schemaStr) {
  let cleaned = schemaStr;
  const modelMatchRegex = /model\s+(\w+)\s+\{([^}]+)\}/g;
  
  cleaned = cleaned.replace(modelMatchRegex, (match, modelName, body) => {
    const lines = body.split('\n');
    const seenFields = new Set();
    const newLines = [];
    
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('@@')) {
        newLines.push(line);
        continue;
      }
      const fieldNameMatch = trimmed.match(/^([a-zA-Z0-9_]+)\s+/);
      if (fieldNameMatch) {
        const fieldName = fieldNameMatch[1];
        if (seenFields.has(fieldName)) {
          // duplicate found, skip it
          continue;
        }
        seenFields.add(fieldName);
      }
      newLines.push(line);
    }
    return `model ${modelName} {${newLines.join('\n')}}`;
  });
  
  return cleaned;
}

// First clean up the mess
schema = cleanDuplicateFields(schema);

// Now safely add required opposite relations
const requiredRelations = [
  { model: 'Institution', rel: 'timetables Timetable[]' },
  { model: 'Campus', rel: 'timetables Timetable[]' },
  { model: 'AcademicYear', rel: 'timetables Timetable[]' },
  { model: 'Program', rel: 'timetables Timetable[]' },
  { model: 'Course', rel: 'timetables Timetable[]' },
  { model: 'Semester', rel: 'timetables Timetable[]' },
  { model: 'Section', rel: 'timetables Timetable[]' },
  { model: 'Shift', rel: 'timetables Timetable[]' },
  
  { model: 'Faculty', rel: 'timetableSlots TimetableSlot[]' },
  { model: 'Faculty', rel: 'constraint FacultyConstraint?' },
  
  { model: 'Subject', rel: 'timetableSlots TimetableSlot[]' },
  { model: 'Subject', rel: 'constraint SubjectConstraint?' },
  
  { model: 'Resource', rel: 'timetableSlots TimetableSlot[]' },
  { model: 'Resource', rel: 'constraint ResourceConstraint?' },
  
  { model: 'TimeBlock', rel: 'timetableSlots TimetableSlot[]' },
  { model: 'Batch', rel: 'timetableSlots TimetableSlot[]' },
  { model: 'Section', rel: 'timetableSlots TimetableSlot[]' }
];

for (const { model, rel } of requiredRelations) {
  schema = addRelationToModel(schema, model, rel);
}

fs.writeFileSync(prismaPath, schema);
console.log('Fixed schema');
