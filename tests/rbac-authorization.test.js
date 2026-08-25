/**
 * RBAC AUTHORIZATION & ACCESS CONTROL TESTS
 * 
 * Pakistan LHW Maternal & Child Health Digital Toolkit
 */

const { executeAITool } = require('../pipeline/tool-registry');

describe('Role-Based Access Control (RBAC) Validation', () => {
  test('LHW can view assigned pregnancy and generate visit summary', () => {
    const lhwUser = { id: 'LHW-001', role: 'LHW', district: 'Rawalpindi', unionCouncil: 'UC-14-MORGAH' };
    const res = executeAITool('generateVisitSummary', { pregnancyId: 'PRG-1002' }, lhwUser);
    expect(res.success).toBe(true);
    expect(res.summary).toContain('Antenatal Visit Summary');
  });

  test('LHW is blocked from generating executive supervisor reports', () => {
    const lhwUser = { id: 'LHW-001', role: 'LHW', district: 'Rawalpindi' };
    const res = executeAITool('generateSupervisorReport', {}, lhwUser);
    expect(res.error).toBeDefined();
    expect(res.error).toContain('Access Denied');
  });

  test('Supervisor is authorized to generate district executive reports', () => {
    const supervisorUser = { id: 'SUP-001', role: 'SUPERVISOR', district: 'Rawalpindi' };
    const res = executeAITool('generateSupervisorReport', {}, supervisorUser);
    expect(res.success).toBe(true);
    expect(res.report).toContain('District Executive Briefing');
  });
});
