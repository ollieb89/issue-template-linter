# issue-template-linter

Validate GitHub issue templates in a repository.

## Usage

```yaml
- uses: ollieb89/issue-template-linter@v1
  with:
    path: '.github/ISSUE_TEMPLATE'
    require-at-least-one: 'true'
```

## Features
- Validates YAML issue templates (.yml, .yaml)
- Validates Markdown issue templates with frontmatter (.md)
- Checks for required fields: name, description/about, body
- Provides a job summary in GitHub Actions UI
