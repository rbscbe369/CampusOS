import { DeterminismSuite } from './determinism-suite';
import { StressSuite } from './stress-suite';

console.log(`\n🚀 CAMPUS OS ENTERPRISE CERTIFICATION SUITE\n`);

try {
  DeterminismSuite.run();
  StressSuite.run();
  
  console.log(`\n[CERTIFICATION COMPLETE] All tests passed. Generating Reports...`);
} catch (e) {
  console.error(e);
  process.exit(1);
}
