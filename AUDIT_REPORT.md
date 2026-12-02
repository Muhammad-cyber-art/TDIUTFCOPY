# Audit report

Baseline c8f897b shipped recovered copy material, assets and a large browser bundle. The audit inspected the source and build tree, URL mapping, content models, authoring endpoints, authentication, migration path, release configuration and runnable tests. Public reference navigation informed the route inventory. Third-party private systems were outside the inspection.

| Priority | Finding | Candidate outcome |
|---|---|---|
| Critical | Inherited branding and media had no documented reuse clearance | Replaced the public build, removed imported fixtures and recovered assets from the candidate tree. Existing database rows require publication approval. Git history still contains the old version. |
| High | Serving imported records by default exposed unreviewed material | Publication applies to lists, details, search and sitemap. Draft image access is checked independently. |
| High | Dependency scans returned advisories in the old lockfiles | Reduced frontend dependencies and updated locked dependencies. Repeat audit results appear in TEST_REPORT.md. |
| High | A replacement frontend needed to preserve the existing stale-edit protection | Preserved optimistic revision checks and tested conflict and reset behavior. |
| Medium | Public categories, detail failures and empty sections were inconsistent | Centralized public routes, added explicit channels, pagination and genuine empty states. |
| Medium | Deployment and recovery evidence was incomplete | Added a production profile, readiness endpoint, request logs, CI checks and a restore rehearsal. |
| Low | The interface shipped a large bundle and assets unrelated to current pages | Rebuilt self-contained assets and measured the output. |

Open acceptance work includes content rights and completeness, external admissions destinations, backup operations, a deployment on the intended host, representative load, and accessibility review with assistive technology.
