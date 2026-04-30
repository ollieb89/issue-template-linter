import { validateIssueTemplate } from '../src/validator';

describe('validateIssueTemplate', () => {
  test('validates a correct YAML template', () => {
    const content = `
name: Bug Report
description: Create a report to help us improve
body:
  - type: textarea
    attributes:
      label: Description
    validations:
      required: true
`;
    const result = validateIssueTemplate(content, 'bug.yml');
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test('fails on missing fields in YAML', () => {
    const content = `
name: Bug Report
`;
    const result = validateIssueTemplate(content, 'bug.yml');
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Missing "description" field');
    expect(result.errors).toContain('Missing or invalid "body" field (must be an array)');
  });

  test('validates a correct Markdown template', () => {
    const content = `---
name: Bug report
about: Create a report to help us improve
title: ''
labels: ''
assignees: ''
---

**Describe the bug**
A clear and concise description of what the bug is.
`;
    const result = validateIssueTemplate(content, 'bug.md');
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test('fails on missing front matter in Markdown', () => {
    const content = `Just some text`;
    const result = validateIssueTemplate(content, 'bug.md');
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Missing YAML front matter');
  });

  test('fails on missing fields in Markdown front matter', () => {
    const content = `---
name: Bug report
---
`;
    const result = validateIssueTemplate(content, 'bug.md');
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Missing "about" in front matter');
  });
});
