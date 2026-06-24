-- Optional: seed sample data (run after schema.sql)
-- Adjust image URLs or upload to Supabase Storage first

insert into public.projects (slug, title, description, body, highlights, status, start_date, end_date, region, partner, budget, image, category, progress, published)
values
  (
    'economic-empowerment',
    'Expanding economic empowerment',
    'A three-year project on women''s economic participation and small business development.',
    array['This three-year initiative strengthens women''s economic participation through training, mentoring, and access to finance for small businesses in Uzbekistan.'],
    array['500+ participants trained', '8 regions covered', 'Micro-guarantee window for SMEs'],
    'active',
    '2024-01-01',
    '2026-12-31',
    'Fergana, Tashkent',
    'UNDEF',
    '$500,000',
    'https://picsum.photos/seed/proj-empower/900/560',
    'Economic development',
    65,
    true
  ),
  (
    'digital-literacy',
    'Digital literacy',
    'Raising digital literacy in rural areas and teaching practical use of technology.',
    array['Delivered through learning modules, an online platform, and a network of local trainers.'],
    array['Modules', 'Online platform', 'Local trainers'],
    'active',
    '2024-06-01',
    '2025-12-31',
    'All regions',
    'IT Park',
    '$250,000',
    'https://picsum.photos/seed/proj-diglit/900/560',
    'Education',
    45,
    true
  )
on conflict (slug) do nothing;

insert into public.publications (slug, title, authors, abstract, body, category, date, featured, image, pub_type, download_url, tags, published)
values
  (
    'economic-reform-2025',
    'Economic reforms: a new phase',
    array['Dr. Aziz Karimov', 'Dr. Gulnora Saidova'],
    'An in-depth analysis of the new phase of economic reforms in Uzbekistan and their impact on society.',
    array['This publication examines the links between structural economic change, stronger market institutions, and a more transparent investment climate.'],
    'Economy',
    '2025-01-15',
    true,
    'https://picsum.photos/seed/pub-economic/900/560',
    'policy_contribution',
    '',
    array['Economy', 'Reforms', 'Investment'],
    true
  ),
  (
    'digital-transformation',
    'Digital transformation strategy',
    array['Dilnoza Rahimova', 'Bobur Alimov'],
    'Pathways to digitize public services and raise citizens'' digital literacy.',
    array['Digital government services are assessed through integrated user experience and back-office processes.'],
    'Technology',
    '2025-01-10',
    true,
    'https://picsum.photos/seed/pub-digital/900/560',
    'report',
    '',
    array['Digitization', 'Government', 'Security'],
    true
  )
on conflict (slug) do nothing;
