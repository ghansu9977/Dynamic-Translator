export type TestOutcome =
  | 'Passed'
  | 'Failed'
  | 'Partial'
  | 'Blocked'
  | 'Not Applicable'
  | 'Not Tested'
  | 'Needs Manual Review';

export interface Finding {
  id: string;
  title: string;
  module: string;
  category: string; // Alias for UI/backward compatibility
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  priority: 'P0' | 'P1' | 'P2' | 'P3';
  url: string;
  browserViewport: string;
  preconditions: string;
  steps: string[];
  expected: string;
  actual: string;
  selector: string;
  evidence: Record<string, string>;
  suggestedFix: string;
  reproducibility: 'Confirmed' | 'Intermittent';
  classification: 'confirmed';
  affectedLocations: string[];
  testCaseIds: string[];
}

export interface TestCase {
  id: string;
  category: string;
  url: string;
  viewport: string;
  scenario: string;
  outcome: TestOutcome;
  result: string;
  findingIds: string[];
}

export interface Observation {
  id: string;
  category: string;
  url: string;
  observation: string;
  verificationNeeded: string;
  recommendation: string;
}

export interface PageCoverageEntry {
  url: string;
  source: 'seed' | 'nav' | 'sitemap' | 'content';
  status: 'Tested' | 'Skipped' | 'Blocked' | 'Failed';
  httpStatus: number;
  pageType: string;
  reason: string;
}

export interface PerformanceMetricEntry {
  url: string;
  viewport: string;
  ttfbMs: number | null;
  domContentLoadedMs: number | null;
  loadMs: number | null;
  fcpMs: number | null;
  lcpMs: number | null;
  cls: number | null;
  requestCount: number;
  totalTransferBytes: number;
  slowResources: string[];
  largeResources: string[];
}

export interface SkippedTestEntry {
  id: string;
  category: string;
  url: string;
  scenario: string;
  outcome: 'Blocked' | 'Not Applicable' | 'Not Tested';
  reason: string;
}

export class AuditResultCollector {
  findings: Finding[] = [];
  testCases: TestCase[] = [];
  observations: Observation[] = [];
  pageCoverage: PageCoverageEntry[] = [];
  performanceMetrics: PerformanceMetricEntry[] = [];
  skippedTests: SkippedTestEntry[] = [];

  private dedupMap = new Map<string, Finding>();
  private bugSeq = 1;
  private tcSeq = 1;
  private obsSeq = 1;
  private skipSeq = 1;

  addFinding(
    dedupKey: string,
    f: Omit<Finding, 'id' | 'classification' | 'affectedLocations' | 'category'>
  ): string {
    const existing = this.dedupMap.get(dedupKey);
    const loc = `${f.url} (${f.browserViewport})`;
    if (existing) {
      if (!existing.affectedLocations.includes(loc) && existing.affectedLocations.length < 15) {
        existing.affectedLocations.push(loc);
      }
      return existing.id;
    }
    const id = `BUG-${String(this.bugSeq++).padStart(3, '0')}`;
    const item: Finding = {
      id,
      classification: 'confirmed',
      category: f.module,
      affectedLocations: [loc],
      ...f
    };
    this.dedupMap.set(dedupKey, item);
    this.findings.push(item);
    return id;
  }

  addTestCase(tc: Omit<TestCase, 'id'>): string {
    const id = `TC-${String(this.tcSeq++).padStart(3, '0')}`;
    this.testCases.push({ id, ...tc });
    return id;
  }

  addObservation(obs: Omit<Observation, 'id'>): string {
    const id = `OBS-${String(this.obsSeq++).padStart(3, '0')}`;
    this.observations.push({ id, ...obs });
    return id;
  }

  addSkipped(entry: Omit<SkippedTestEntry, 'id'>): string {
    const id = `SKIP-${String(this.skipSeq++).padStart(3, '0')}`;
    this.skippedTests.push({ id, ...entry });
    return id;
  }
}
