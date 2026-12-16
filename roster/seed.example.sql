-- TEMPLATE ONLY. Neutral placeholders: no real client names or logos belong in this repository.
--
-- To load the real roster:
--   1. Copy this file to roster/seed.local.sql (ignored by git, never commit it).
--   2. Replace display_name, label and logo_data_uri with the real values.
--      Convert a logo to a data URI with:  base64 -w0 logo.svg  ->  data:image/svg+xml;base64,<output>
--   3. Run: npx wrangler d1 execute <your-db-name> --remote --file=roster/seed.local.sql
--
-- Re-running replaces the whole roster.

DELETE FROM roster_clients;
INSERT INTO roster_clients (sort_order, display_name, label, logo_data_uri) VALUES
(1, 'Client A', 'Industry label', 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgNDgiPjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iNDgiIHJ4PSI4IiBmaWxsPSIjZjNlY2ZmIi8+PGNpcmNsZSBjeD0iMjQiIGN5PSIyNCIgcj0iMTIiIGZpbGw9IiM4YzUyZmYiLz48cmVjdCB4PSI0NCIgeT0iMTgiIHdpZHRoPSI1NiIgaGVpZ2h0PSIxMiIgcng9IjYiIGZpbGw9IiM2YTJmZTAiLz48L3N2Zz4='),
(2, 'Client B', 'Industry label', 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgNDgiPjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iNDgiIHJ4PSI4IiBmaWxsPSIjZjNlY2ZmIi8+PHJlY3QgeD0iMTQiIHk9IjEyIiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHJ4PSI0IiBmaWxsPSIjOGM1MmZmIi8+PHJlY3QgeD0iNDQiIHk9IjE4IiB3aWR0aD0iNjAiIGhlaWdodD0iMTIiIHJ4PSI2IiBmaWxsPSIjNmEyZmUwIi8+PC9zdmc+'),
(3, 'Client C', 'Industry label', 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgNDgiPjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iNDgiIHJ4PSI4IiBmaWxsPSIjZjNlY2ZmIi8+PHBhdGggZD0iTTE0IDM2IDI2IDEybDEyIDI0eiIgZmlsbD0iIzhjNTJmZiIvPjxyZWN0IHg9IjQ0IiB5PSIxOCIgd2lkdGg9IjUyIiBoZWlnaHQ9IjEyIiByeD0iNiIgZmlsbD0iIzZhMmZlMCIvPjwvc3ZnPg=='),
(4, 'Client D', 'Industry label', 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgNDgiPjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iNDgiIHJ4PSI4IiBmaWxsPSIjZjNlY2ZmIi8+PHJlY3QgeD0iMTIiIHk9IjE2IiB3aWR0aD0iOTYiIGhlaWdodD0iMTYiIHJ4PSI4IiBmaWxsPSIjOGM1MmZmIi8+PC9zdmc+'),
(5, 'Client E', 'Industry label', 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgNDgiPjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iNDgiIHJ4PSI4IiBmaWxsPSIjZjNlY2ZmIi8+PGNpcmNsZSBjeD0iMjQiIGN5PSIyNCIgcj0iMTIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzhjNTJmZiIgc3Ryb2tlLXdpZHRoPSI1Ii8+PHJlY3QgeD0iNDQiIHk9IjE4IiB3aWR0aD0iNTgiIGhlaWdodD0iMTIiIHJ4PSI2IiBmaWxsPSIjNmEyZmUwIi8+PC9zdmc+'),
(6, 'Client F', 'Industry label', 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgNDgiPjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iNDgiIHJ4PSI4IiBmaWxsPSIjZjNlY2ZmIi8+PHJlY3QgeD0iMTQiIHk9IjE0IiB3aWR0aD0iMTAiIGhlaWdodD0iMjAiIGZpbGw9IiM4YzUyZmYiLz48cmVjdCB4PSIyOCIgeT0iMTQiIHdpZHRoPSIxMCIgaGVpZ2h0PSIyMCIgZmlsbD0iIzZhMmZlMCIvPjxyZWN0IHg9IjQ0IiB5PSIxOCIgd2lkdGg9IjU2IiBoZWlnaHQ9IjEyIiByeD0iNiIgZmlsbD0iIzZhMmZlMCIvPjwvc3ZnPg=='),
(7, 'Confidential client', 'Oil & gas · Confidential', 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgNDgiPjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iNDgiIHJ4PSI4IiBmaWxsPSIjZjNlY2ZmIi8+PHBhdGggZD0iTTYwIDZjOCAxMCAxNCAxNyAxNCAyNWExNCAxNCAwIDAgMS0yOCAwYzAtOCA2LTE1IDE0LTI1eiIgZmlsbD0iIzZhMmZlMCIvPjxwYXRoIGQ9Ik02MCAyMmM0IDUgNiA4IDYgMTFhNiA2IDAgMCAxLTEyIDBjMC0zIDItNiA2LTExeiIgZmlsbD0iI2YzZWNmZiIvPjwvc3ZnPg==');
