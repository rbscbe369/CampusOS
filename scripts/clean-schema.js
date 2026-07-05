const fs = require('fs');
const path = require('path');

const prismaPath = path.join(__dirname, '../packages/database/prisma/schema.prisma');
let schema = fs.readFileSync(prismaPath, 'utf-8');

// Function to remove a field from a specific model
function removeFieldFromModel(schemaStr, modelName, fieldName) {
  const modelRegex = new RegExp(`(model ${modelName} \\{[^}]*})`, 'g');
  return schemaStr.replace(modelRegex, (match) => {
    // Replace the exact field line
    const fieldRegex = new RegExp(`^\\s*${fieldName}\\s+.*$`, 'gm');
    return match.replace(fieldRegex, '');
  });
}

schema = removeFieldFromModel(schema, 'Building', 'timetables');
schema = removeFieldFromModel(schema, 'Floor', 'timetables');
schema = removeFieldFromModel(schema, 'Department', 'timetables');

schema = removeFieldFromModel(schema, 'Student', 'timetableSlots');
schema = removeFieldFromModel(schema, 'Student', 'constraint');

schema = removeFieldFromModel(schema, 'Timetable', 'timetableSlots');
schema = removeFieldFromModel(schema, 'Timetable', 'constraint');

schema = removeFieldFromModel(schema, 'Subject', 'constraint'); // The wrong constraint
schema = removeFieldFromModel(schema, 'Subject', 'timetables'); 

schema = addRelationToModel(schema, 'Subject', 'constraint SubjectConstraint?');
schema = addRelationToModel(schema, 'Subject', 'timetableSlots TimetableSlot[]');

// Helper to safely add relation
function addRelationToModel(schemaStr, modelName, relationString) {
  const modelRegex = new RegExp(`(model ${modelName} \\{[^}]*)(})`, 'g');
  return schemaStr.replace(modelRegex, (match, p1, p2) => {
    const fieldName = relationString.trim().split(/\s+/)[0];
    const fieldRegex = new RegExp(`^\\s*${fieldName}\\s+`, 'm');
    if (fieldRegex.test(p1)) return match;
    return `${p1}  ${relationString}\n${p2}`;
  });
}

fs.writeFileSync(prismaPath, schema);
console.log('Cleaned schema');
