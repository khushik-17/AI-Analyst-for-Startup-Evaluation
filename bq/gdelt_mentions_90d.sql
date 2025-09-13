SELECT COUNT(*) AS mentions_90d FROM `gdelt-bq.gdeltv2.gkg` WHERE DATE(date)>=DATE_SUB(CURRENT_DATE(), INTERVAL 90 DAY) AND (LOWER(mentions) LIKE @kw1 OR LOWER(mentions) LIKE @kw2);
