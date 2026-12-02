# Feature matrix

| Workflow and public routes | Implementation | Acceptance boundary |
|---|---|---|
| Home and search, / and /search | Multilingual navigation, latest published items, directory and database record search | Search returns bounded results from six record types plus matching navigation |
| About, leadership, offices, departments and department detail | Published institution, staff and directory records | Department members require publication and a published parent in the detail view |
| /kunduzgi, /sirtqi, /magistratura | Programmes, codes, fees when supplied, sorting and paging | Institution supplies reviewed records |
| /newsAll, /publicNews, /newsUnversity, /xalqaroNews, /news/ID | News, events, campus and international channels; record detail | Unclassified news remains available in the full listing when published |
| /qqk and /qqk/ID | Article collection and detail | Draft details return 404 |
| /partners, /rules and /rulesEtika | Structured partner and policy records | Empty directories render without invented entries |
| /regulation, /study, /elonlar, /tashkiliytuzilmasi, /qoidalar, /Vacancies, /TTJ, /XQQ, /YPK, /napravleniya | Ordered translated editorial pages with links and images | Editors create and publish the institutional material |
| /form, /entry | Admissions and student-service information, including approved external links | No application intake, student login or external provider credentials are configured |
| /university, /sdf, /test2 | Redirect to canonical directory sections | Preserves old entry points |
| Structured admin | Authenticated CRUD, publication filters, record ordering, selected CSV export and user/group management | Model permissions control access |
| Visual editor | Edit marked text, navigation, images, attributes, visibility, ordering and added blocks by language; reset and audit history | Editor controls apply to marked elements. Application logic, auth screens and browser chrome are outside the visual editor |
| Indexing and health | Canonical and social metadata, sitemap, robots, real 404, readiness | Visual-only overrides are applied after JavaScript loads; server metadata reflects structured records |
