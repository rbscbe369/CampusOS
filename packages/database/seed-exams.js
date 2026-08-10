"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var client_1 = require("@prisma/client");
var prisma = new client_1.PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var institutionId, ay, subject1, subject2, examId, versionId, exam, version, session1, session2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    institutionId = '11111111-1111-1111-1111-111111111111';
                    console.log('Seeding Examinations...');
                    return [4 /*yield*/, prisma.academicYear.findFirst({
                            where: { institutionId: institutionId }
                        })];
                case 1:
                    ay = _a.sent();
                    if (!ay) {
                        throw new Error('No Academic Year found! Run seed-timetable.ts first.');
                    }
                    return [4 /*yield*/, prisma.subject.findUnique({
                            where: { institutionId_code: { institutionId: institutionId, code: 'CS101' } }
                        })];
                case 2:
                    subject1 = _a.sent();
                    return [4 /*yield*/, prisma.subject.findUnique({
                            where: { institutionId_code: { institutionId: institutionId, code: 'MATH201' } }
                        })];
                case 3:
                    subject2 = _a.sent();
                    if (!subject1 || !subject2) {
                        throw new Error('Subjects not found! Run seed-timetable.ts first.');
                    }
                    examId = '44444444-4444-4444-4444-444444444444';
                    versionId = '44444444-4444-4444-4444-444444444445';
                    return [4 /*yield*/, prisma.examination.upsert({
                            where: { institutionId_code: { institutionId: institutionId, code: 'FALL26-MID' } },
                            update: {},
                            create: {
                                id: examId,
                                institutionId: institutionId,
                                academicYearId: ay.id,
                                code: 'FALL26-MID',
                                name: 'Fall 2026 Mid-Term Examination',
                                examType: 'MID_TERM',
                                status: 'PUBLISHED',
                                startDate: new Date('2026-10-15T00:00:00.000Z'),
                                endDate: new Date('2026-10-25T00:00:00.000Z')
                            }
                        })];
                case 4:
                    exam = _a.sent();
                    return [4 /*yield*/, prisma.examinationVersion.upsert({
                            where: { id: versionId },
                            update: {},
                            create: {
                                id: versionId,
                                examinationId: examId,
                                versionNumber: 1,
                                name: 'Final Schedule v1.0',
                                isPublished: true
                            }
                        })];
                case 5:
                    version = _a.sent();
                    return [4 /*yield*/, prisma.examinationSession.upsert({
                            where: { id: '44444444-4444-4444-4444-444444444446' },
                            update: {},
                            create: {
                                id: '44444444-4444-4444-4444-444444444446',
                                versionId: versionId,
                                date: new Date('2026-10-15T00:00:00.000Z'),
                                sessionType: 'MORNING',
                                startTime: '09:00',
                                endTime: '12:00'
                            }
                        })];
                case 6:
                    session1 = _a.sent();
                    return [4 /*yield*/, prisma.examinationSession.upsert({
                            where: { id: '44444444-4444-4444-4444-444444444447' },
                            update: {},
                            create: {
                                id: '44444444-4444-4444-4444-444444444447',
                                versionId: versionId,
                                date: new Date('2026-10-16T00:00:00.000Z'),
                                sessionType: 'AFTERNOON',
                                startTime: '13:00',
                                endTime: '16:00'
                            }
                        })];
                case 7:
                    session2 = _a.sent();
                    // Create Papers
                    return [4 /*yield*/, prisma.examinationPaper.create({
                            data: {
                                sessionId: session1.id,
                                subjectId: subject1.id,
                                durationMinutes: 180,
                                maximumMarks: 100,
                                passMarks: 40
                            }
                        })];
                case 8:
                    // Create Papers
                    _a.sent();
                    return [4 /*yield*/, prisma.examinationPaper.create({
                            data: {
                                sessionId: session2.id,
                                subjectId: subject2.id,
                                durationMinutes: 180,
                                maximumMarks: 100,
                                passMarks: 40
                            }
                        })];
                case 9:
                    _a.sent();
                    console.log('Examinations seeded successfully!');
                    return [2 /*return*/];
            }
        });
    });
}
main()
    .catch(function (e) {
    console.error(e);
    process.exit(1);
})
    .finally(function () { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma.$disconnect()];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
