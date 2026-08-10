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
        var institutionId, ayId, ay, wpId, wp, shiftId, shift, timeBlocksData, _i, timeBlocksData_1, tb, existing, subject1, subject2, faculty1, faculty2, room1, room2, timetableId, tt, versionId;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    institutionId = '11111111-1111-1111-1111-111111111111';
                    console.log('Seeding Timetable Dependencies...');
                    ayId = '44444444-4444-4444-4444-444444444444';
                    return [4 /*yield*/, prisma.academicYear.upsert({
                            where: { id: ayId },
                            update: {},
                            create: {
                                id: ayId,
                                institutionId: institutionId,
                                name: 'Academic Year 2026-2027',
                                startDate: new Date('2026-08-01'),
                                endDate: new Date('2027-05-31')
                            }
                        })];
                case 1:
                    ay = _a.sent();
                    wpId = '55555555-5555-5555-5555-555555555555';
                    return [4 /*yield*/, prisma.workingPattern.upsert({
                            where: { id: wpId },
                            update: {},
                            create: {
                                id: wpId,
                                institutionId: institutionId,
                                name: 'Monday to Friday',
                                patternType: 'WEEKLY',
                                config: {}
                            }
                        })];
                case 2:
                    wp = _a.sent();
                    shiftId = '66666666-6666-6666-6666-666666666666';
                    return [4 /*yield*/, prisma.shift.upsert({
                            where: { id: shiftId },
                            update: {},
                            create: {
                                id: shiftId,
                                institutionId: institutionId,
                                code: 'DAY',
                                name: 'Day Shift',
                                startTime: '09:00',
                                endTime: '15:00'
                            }
                        })];
                case 3:
                    shift = _a.sent();
                    timeBlocksData = [
                        { seq: 1, type: 'TEACHING', start: '09:00', end: '10:00', dur: 60, name: 'Period 1' },
                        { seq: 2, type: 'TEACHING', start: '10:00', end: '11:00', dur: 60, name: 'Period 2' },
                        { seq: 3, type: 'LUNCH', start: '11:00', end: '12:00', dur: 60, name: 'Lunch Break' },
                        { seq: 4, type: 'TEACHING', start: '12:00', end: '13:00', dur: 60, name: 'Period 3' },
                        { seq: 5, type: 'TEACHING', start: '13:00', end: '14:00', dur: 60, name: 'Period 4' }
                    ];
                    _i = 0, timeBlocksData_1 = timeBlocksData;
                    _a.label = 4;
                case 4:
                    if (!(_i < timeBlocksData_1.length)) return [3 /*break*/, 8];
                    tb = timeBlocksData_1[_i];
                    return [4 /*yield*/, prisma.timeBlock.findFirst({ where: { shiftId: shift.id, sequence: tb.seq } })];
                case 5:
                    existing = _a.sent();
                    if (!!existing) return [3 /*break*/, 7];
                    return [4 /*yield*/, prisma.timeBlock.create({
                            data: {
                                shiftId: shift.id,
                                sequence: tb.seq,
                                blockType: tb.type,
                                startTime: tb.start,
                                endTime: tb.end,
                                durationMinutes: tb.dur,
                                displayName: tb.name
                            }
                        })];
                case 6:
                    _a.sent();
                    _a.label = 7;
                case 7:
                    _i++;
                    return [3 /*break*/, 4];
                case 8: return [4 /*yield*/, prisma.subject.upsert({
                        where: { institutionId_code: { institutionId: institutionId, code: 'CS101' } },
                        update: {},
                        create: { institutionId: institutionId, code: 'CS101', name: 'Computer Science 101' }
                    })];
                case 9:
                    subject1 = _a.sent();
                    return [4 /*yield*/, prisma.subject.upsert({
                            where: { institutionId_code: { institutionId: institutionId, code: 'MATH201' } },
                            update: {},
                            create: { institutionId: institutionId, code: 'MATH201', name: 'Advanced Calculus' }
                        })];
                case 10:
                    subject2 = _a.sent();
                    return [4 /*yield*/, prisma.faculty.upsert({
                            where: { institutionId_employeeCode: { institutionId: institutionId, employeeCode: 'EMP-001' } },
                            update: {},
                            create: { institutionId: institutionId, employeeCode: 'EMP-001', firstName: 'Alan', lastName: 'Turing', email: 'alan@campusos.com' }
                        })];
                case 11:
                    faculty1 = _a.sent();
                    return [4 /*yield*/, prisma.faculty.upsert({
                            where: { institutionId_employeeCode: { institutionId: institutionId, employeeCode: 'EMP-002' } },
                            update: {},
                            create: { institutionId: institutionId, employeeCode: 'EMP-002', firstName: 'Ada', lastName: 'Lovelace', email: 'ada@campusos.com' }
                        })];
                case 12:
                    faculty2 = _a.sent();
                    return [4 /*yield*/, prisma.resource.upsert({
                            where: { institutionId_code: { institutionId: institutionId, code: 'ROOM-101' } },
                            update: {},
                            create: { institutionId: institutionId, code: 'ROOM-101', name: 'Turing Hall', resourceType: 'CLASSROOM' }
                        })];
                case 13:
                    room1 = _a.sent();
                    return [4 /*yield*/, prisma.resource.upsert({
                            where: { institutionId_code: { institutionId: institutionId, code: 'ROOM-102' } },
                            update: {},
                            create: { institutionId: institutionId, code: 'ROOM-102', name: 'Lovelace Lab', resourceType: 'LAB' }
                        })];
                case 14:
                    room2 = _a.sent();
                    timetableId = '22222222-2222-2222-2222-222222222222';
                    return [4 /*yield*/, prisma.timetable.upsert({
                            where: { id: timetableId },
                            update: {},
                            create: {
                                id: timetableId,
                                institutionId: institutionId,
                                academicYearId: ay.id,
                                shiftId: shift.id,
                                name: 'Computer Science - Fall 2026',
                                status: 'PUBLISHED'
                            }
                        })];
                case 15:
                    tt = _a.sent();
                    versionId = '33333333-3333-3333-3333-333333333333';
                    return [4 /*yield*/, prisma.timetableVersion.upsert({
                            where: { id: versionId },
                            update: {},
                            create: {
                                id: versionId,
                                timetableId: tt.id,
                                versionNumber: 1,
                                name: 'v1 - Final',
                                isPublished: true
                            }
                        })];
                case 16:
                    _a.sent();
                    console.log('Timetable dependencies seeded successfully!');
                    return [2 /*return*/];
            }
        });
    });
}
main()
    .catch(function (e) {
    console.error(e);
    throw e;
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
