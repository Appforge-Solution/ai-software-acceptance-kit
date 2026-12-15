# Security Policy

## Reporting a Vulnerability

If you discover a security issue in `ai-software-acceptance-kit`, please email `balint@appforge.hu` rather than opening a public issue.

## Dependency Note (`exceljs` / transitive `unzipper`)

`exceljs` is used exclusively as a local build-time generator (`npm run build:workbooks`) that writes `.xlsx` workbooks from trusted static JSON files in `data/`. This repository never parses untrusted external archives or runs `exceljs` in a production server request path.
