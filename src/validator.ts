import * as yaml from 'js-yaml';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateIssueTemplate(content: string, filename: string): ValidationResult {
  const errors: string[] = [];
  const isYaml = filename.endsWith('.yml') || filename.endsWith('.yaml');
  const isMd = filename.endsWith('.md');

  if (isYaml) {
    try {
      const doc = yaml.load(content) as any;
      if (!doc) {
        errors.push('File is empty or invalid YAML');
      } else {
        if (!doc.name) errors.push('Missing "name" field');
        if (!doc.description) errors.push('Missing "description" field');
        if (!doc.body || !Array.isArray(doc.body)) {
          errors.push('Missing or invalid "body" field (must be an array)');
        } else if (doc.body.length === 0) {
          errors.push('"body" field is empty');
        }
      }
    } catch (e: any) {
      errors.push(`Invalid YAML: ${e.message}`);
    }
  } else if (isMd) {
    const frontMatterMatch = content.match(/^---\s*([\s\S]*?)\n---/);
    if (!frontMatterMatch) {
      errors.push('Missing YAML front matter');
    } else {
      try {
        const doc = yaml.load(frontMatterMatch[1]) as any;
        if (!doc.name) errors.push('Missing "name" in front matter');
        if (!doc.about) errors.push('Missing "about" in front matter');
      } catch (e: any) {
        errors.push(`Invalid front matter YAML: ${e.message}`);
      }
    }
  } else {
    errors.push('Unsupported file extension (use .yml, .yaml, or .md)');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
