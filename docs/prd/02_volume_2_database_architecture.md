# Volume 2: Enterprise Database & Data Governance

## 1. Unified Schema Strategy
Digireach CampusOS utilizes a master PostgreSQL database managed via Prisma ORM. The schema is designed for multi-tenancy, strict referential integrity, and high-performance querying across interconnected domains.

### 1.1 The Organization Lineage Model
Rather than simple parent-child relationships, `OrganizationUnit` uses a `lineagePath` (e.g., `/[trust_id]/[univ_id]/[campus_id]/`) combined with hierarchical indexes to allow O(1) queries for all students or faculty under a specific branch of the institution tree, enabling the **Enterprise Organization Control Center**.

### 1.2 Global Student Passport
The `GlobalStudentPassport` decouples the student's core identity from their specific institution enrollment. This enables the **Enterprise Student Mobility** engine, allowing students to seamlessly transfer between campuses under the same trust while preserving a lifelong `HistoricalAcademicRecord` and `StudentSkillPassport`.

## 2. Master Domain Clusters (v1.0)

### 2.1 Academic Excellence
- `CurriculumVersion`, `CourseOutcome`, `ProgrammeOutcome`, `OutcomeMapping`
- Generates live Outcome Based Education (OBE) compliance reports using Bloom's Taxonomy.

### 2.2 Enterprise Analytics Warehouse
- Operational data is flattened into `AnalyticsWarehouseSnapshot` to power the Executive Dashboards without locking transactional tables.
- `CanonicalKpiMapping` normalizes institution-specific metrics (e.g., "CBSE_ATTENDANCE") into unified enterprise metrics (e.g., "ATTENDANCE_PCT").

### 2.3 Operations & Vendor Management
- End-to-end tracking of `Vendor`, `Contractor`, `WorkOrder`, and `Asset`.
- Generates live `BuildingHealthScore` metrics for facility management.

### 2.4 Enterprise Workflows & Intelligence
- `BusinessRule` and `WorkflowDefinition` store JSON-based logic, entirely removing hardcoded policies for promotions, attendance, and leave requests.
- `AuditTrail` captures immutable Before/After JSON states for all critical operations.

## 3. Data Governance & Security
- **Multi-Tenant Isolation:** Enforced via middleware and `organizationId` scoping on all queries.
- **Soft Deletes & Legal Holds:** Ensures compliance with international data retention laws.
- **GDPR / DPDP Act Readiness:** Built-in anonymization and consent management frameworks.
