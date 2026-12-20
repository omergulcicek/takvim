-- Kapsam dışı Premier Lig / La Liga maçlarını sil (6 Aralık 2026 koşusundan itibaren hatalı eklenenler)
-- Kapsam: Premier Lig'de Arsenal, Liverpool, Manchester City, Manchester United, Tottenham, Chelsea;
-- La Liga'da Barcelona, Real Madrid. Bu takımlardan hiçbirinin oynamadığı maçlar silinir.
-- event_categories ve event_gregorian_dates satırları ON DELETE CASCADE ile gider.

DELETE FROM takvim.events e
WHERE e.title ~ ' - '
  AND EXISTS (
    SELECT 1 FROM takvim.event_categories ec
    JOIN takvim.categories c ON c.id = ec.category_id
    WHERE ec.event_id = e.id AND c.slug IN ('premier-lig', 'la-liga')
  )
  AND NOT (e.title ~ '(Arsenal|Liverpool|Manchester City|Manchester United|Tottenham|Chelsea|Barcelona|Real Madrid)')
  AND NOT EXISTS (
    SELECT 1 FROM takvim.event_categories ec
    JOIN takvim.categories c ON c.id = ec.category_id
    WHERE ec.event_id = e.id AND c.slug NOT IN ('premier-lig', 'la-liga')
  );
