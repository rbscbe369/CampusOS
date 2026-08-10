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
        var institutionId, ay, student, template, feeStructure, invoice1, invoice2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    institutionId = '11111111-1111-1111-1111-111111111111';
                    console.log('Seeding Finance Data...');
                    return [4 /*yield*/, prisma.academicYear.findFirst({
                            where: { institutionId: institutionId }
                        })];
                case 1:
                    ay = _a.sent();
                    if (!ay) {
                        throw new Error('No Academic Year found! Run seed-timetable.ts first.');
                    }
                    return [4 /*yield*/, prisma.student.findFirst({
                            where: { institutionId: institutionId }
                        })];
                case 2:
                    student = _a.sent();
                    if (!!student) return [3 /*break*/, 4];
                    console.log('No student found. Creating a mock student...');
                    return [4 /*yield*/, prisma.student.create({
                            data: {
                                institutionId: institutionId,
                                admissionNumber: 'ADM-2026-001',
                                firstName: 'John',
                                lastName: 'Doe',
                            }
                        })];
                case 3:
                    student = _a.sent();
                    _a.label = 4;
                case 4: return [4 /*yield*/, prisma.feeTemplate.upsert({
                        where: { institutionId_code: { institutionId: institutionId, code: 'TUI-FALL-26' } },
                        update: {},
                        create: {
                            institutionId: institutionId,
                            code: 'TUI-FALL-26',
                            name: 'Fall 2026 Tuition Fee',
                            description: 'Standard tuition fee for Fall 2026 semester',
                            feeType: 'TUITION',
                        }
                    })];
                case 5:
                    template = _a.sent();
                    return [4 /*yield*/, prisma.feeStructure.create({
                            data: {
                                feeTemplateId: template.id,
                                academicYearId: ay.id,
                                amount: 5000.00
                            }
                        })];
                case 6:
                    feeStructure = _a.sent();
                    return [4 /*yield*/, prisma.invoice.create({
                            data: {
                                studentId: student.id,
                                feeStructureId: feeStructure.id,
                                invoiceNumber: 'INV-2026-001',
                                issueDate: new Date('2026-07-01T00:00:00Z'),
                                dueDate: new Date('2026-08-01T00:00:00Z'),
                                totalAmount: 5000.00,
                                amountPaid: 0,
                                status: 'PENDING'
                            }
                        })];
                case 7:
                    invoice1 = _a.sent();
                    return [4 /*yield*/, prisma.invoice.create({
                            data: {
                                studentId: student.id,
                                feeStructureId: feeStructure.id,
                                invoiceNumber: 'INV-2026-002',
                                issueDate: new Date('2026-06-01T00:00:00Z'),
                                dueDate: new Date('2026-07-01T00:00:00Z'),
                                totalAmount: 5000.00,
                                amountPaid: 5000.00,
                                status: 'PAID'
                            }
                        })];
                case 8:
                    invoice2 = _a.sent();
                    // 5. Payment Transaction
                    return [4 /*yield*/, prisma.paymentTransaction.create({
                            data: {
                                invoiceId: invoice2.id,
                                transactionId: 'TXN-ABC-12345',
                                amount: 5000.00,
                                paymentMethod: 'CREDIT_CARD',
                                status: 'SUCCESS'
                            }
                        })];
                case 9:
                    // 5. Payment Transaction
                    _a.sent();
                    console.log('Finance seeded successfully!');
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
