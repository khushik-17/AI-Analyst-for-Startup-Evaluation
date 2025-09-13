SELECT COUNT(*) AS patents_total FROM `patents-public-data.patents.publications` WHERE LOWER(assignee_harmonized) LIKE @kw OR LOWER(title_localized) LIKE @kw;
