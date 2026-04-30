import * as core from '@actions/core';
import * as fs from 'fs';
import * as path from 'path';
import { validateIssueTemplate } from './validator';

async function run(): Promise<void> {
  try {
    const templatePath = core.getInput('path');
    const requiredAtLeastOne = core.getInput('require-at-least-one') === 'true';

    if (!fs.existsSync(templatePath)) {
      if (requiredAtLeastOne) {
        core.setFailed(`Template path ${templatePath} does not exist`);
      } else {
        core.info(`Template path ${templatePath} does not exist, but require-at-least-one is false. Skipping.`);
      }
      return;
    }

    const files = fs.readdirSync(templatePath).filter(f => 
      f.endsWith('.md') || f.endsWith('.yml') || f.endsWith('.yaml')
    );

    if (files.length === 0) {
      if (requiredAtLeastOne) {
        core.setFailed('No issue templates found in ' + templatePath);
      } else {
        core.info('No issue templates found, but require-at-least-one is false.');
      }
      return;
    }

    let hasErrors = false;
    const summary = core.summary.addHeading('Issue Template Linter Results');
    const tableData: any[][] = [['File', 'Status', 'Errors']];

    for (const file of files) {
      const filePath = path.join(templatePath, file);
      const content = fs.readFileSync(filePath, 'utf8');
      const result = validateIssueTemplate(content, file);

      if (!result.valid) {
        hasErrors = true;
        tableData.push([file, '❌', result.errors.join('<br>')]);
      } else {
        tableData.push([file, '✅', '-']);
      }
    }

    summary.addTable(tableData);
    await summary.write();

    if (hasErrors) {
      core.setFailed('Issue template validation failed. See summary for details.');
    } else {
      core.info('All issue templates are valid.');
    }

  } catch (error: any) {
    core.setFailed(error.message);
  }
}

run();
