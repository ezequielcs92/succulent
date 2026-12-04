-- Initial catalogue content, as the Figma templates show it ("Category - Mezcal", "Brand - Mal Bien").
-- Images point at files bundled in /public until they are replaced from the panel.

insert into public.categories (slug, name, position, published, intro, intro_image, origin, origin_image, species_title, species, species_text, craft_text, craft_image, portfolio_text)
values (
  'mezcal', 'Mezcal', 10, true,
  $t$Mexcalli — "oven-cooked agave" in Nahuatl — is both the origin and the essence of the word. Agave had been at the centre of Mesoamerican life long before distillation arrived: consumed as Pulque, woven into ceremony, considered sacred.

The still came later, and from an unexpected direction — introduced to the Pacific coastal communities of Mexico by Filipino settlers travelling the Manila-Acapulco galleon route in the sixteenth century, who had been using similar technology to distil coconut liquor. Indigenous communities applied it to agave, and Mezcal was born. It survived colonial prohibition and generations of clandestine production. The Denomination of Origin came in 1994 — late, by any measure, for a spirit this old.$t$,
  '/images/categories/mezcal/intro.webp',
  $t$Mezcal means "cooked agave" — and that single act of transformation, roasting the piña in earthen pits before fermentation and distillation, is where its character begins. Produced from over 40 agave species across nine certified regions — Oaxaca, Guerrero, Durango, San Luis Potosí, Zacatecas, Guanajuato, Tamaulipas, Michoacán, Puebla, Aguascalientes, Morelos, and Estado de México — it is the broadest and most ecologically diverse of all Mexican spirits.

Herbaceous, fruity, floral, earthy, smoky: the flavour is determined by the agave species, the land it grew on, and the family recipe used to transform it. At Succulent Spirits & Co., we source directly from producers for whom that knowledge is simply how things are done.$t$,
  '/images/categories/mezcal/origin.webp',
  $t$Agave diversity sits
at the center of Mezcal$t$,
  $j$[
    {"name": "Agave Angustifolia", "description": "The most widely cultivated species for mezcal, known for its versatility across different production methods."},
    {"name": "Agave Potatorum", "description": "A smaller agave, often found in the hills of Oaxaca, prized for its aromatic complexity."},
    {"name": "Agave Marmorata", "description": "Slow-growing and often found in rocky terrain, this agave can take decades to reach maturity."},
    {"name": "Agave Karwinskii", "description": "Recognized by its tall, trunk-like form, this species includes regional varieties such as Madrecuixe, Cuishe, and Barril."}
  ]$j$::jsonb,
  $t$Many other agave species contribute to mezcal's diversity, growing in different soils, climates, and elevations across Mexico.

Some mature in less than a decade. Others require twenty years or more before they can be harvested.

Each species offers different possibilities in the hands of a mezcalero.$t$,
  $t$Agaves are harvested at maturity, their piñas slowly cooked in underground ovens lined with stone and earth.

The cooked fibers are crushed, releasing juices that ferment naturally in open-air wooden vats.

Distillation takes place in small copper or clay stills, guided by regional practice and the preferences of each producer.

Temperature, timing, and material all influence the final distillate.

NO TWO BATCHES DEVELOP IN EXACTLY THE SAME WAY.$t$,
  '/images/categories/mezcal/craft.webp',
  $t$It’s essential for our portfolio to be as alive as the Mezcal movement itself.

It evolves, resists, adapts.

It celebrates the past, while opening doors to the future.$t$
)
on conflict (slug) do nothing;

-- the other categories of the design, as drafts until their content is written
insert into public.categories (slug, name, position, published)
values
  ('tequila', 'Tequila', 20, false),
  ('destilado-de-agave', 'Destilado de Agave', 30, false),
  ('raicilla', 'Raicilla', 40, false),
  ('sotol', 'Sotol', 50, false),
  ('bacanora', 'Bacanora', 60, false),
  ('pulque', 'Pulque', 70, false)
on conflict (slug) do nothing;

-- mezcal brands already on the Home grid
update public.brands set category_id = (select id from public.categories where slug = 'mezcal')
where slug in ('mal-bien', 'calenda', 'bozal', 'cinco-sentidos', 'burrito-fiestero', 'rezpiral', 'vinatero', 'ultramundo', 'el-mero-mero', 'viviente');

-- brands that the Mezcal page lists but the Home grid does not
insert into public.brands (slug, name, category, category_id, image, position, active)
select v.slug, v.name, null, (select id from public.categories where slug = 'mezcal'), v.image, 0, true
from (values
  ('el-tigre-lazaro', 'El Tigre Lazaro', '/images/products/el-tigre-lazaro.webp'),
  ('neta', 'Neta', '/images/products/neta.webp'),
  ('pensador', 'Pensador', '/images/products/pensador.webp')
) as v(slug, name, image)
on conflict (slug) do nothing;

-- Mal Bien brand page
update public.brands set
  page_published = true,
  tag = 'Mezcal & Destilados de Agave',
  intro = $t$Mal Bien is a collection of agave spirits gathered from small producers across Mexico, curated by founders Ben Scott and Anthony Silas through years of travel, tasting, and a shared appetite for what feels delicious, authentic, and deeply rooted in place. What began as a search for memorable spirits gradually became a portfolio curated by experience, palate, and a genuine affection for the people behind each bottle.$t$,
  intro_image = '/images/brands/mal-bien/intro.webp',
  regions = array['michoacan', 'guerrero', 'oaxaca'],
  regions_text = $t$That sense of discovery remains central to Mal Bien. Rather than pursuing a single style, the project brings together expressions selected for the places they speak from. In each one, the landscape remains perceptible: the techniques that became tradition in the village, and the expertise of the mezcalero who brought the spirit to life.$t$,
  range_text = $t$Mal Bien’s range moves easily between contemplation and conviviality. These are spirits with enough character to be savored neat, yet enough clarity and structure to hold their own in cocktails. What unites them is not format, but a feeling: a sense of place, a point of view, and stories worth sharing.$t$,
  why_a = $t$A European exclusive at Succulent Spirits & Co., we were thrilled to premiere this meticulously selected range in Europe, beginning with Lucio Morales López Espadín White Tape. Already a speakeasy classic in New York and a favorite among bartenders for Mezcal cocktails, it opened the door to the wider world of Mal Bien Green and Black Tape destilados de agave. Together, they form a selection with real range and character — something that speaks to newcomers, Mezcal enthusiasts, and collectors alike.$t$,
  why_b = $t$We are especially drawn to the community impact behind these spirits, and to the way Mal Bien supports small makers while helping their work reach further. When in Amsterdam, ask for Mal Bien at one of your favorite bars.$t$,
  website = 'https://www.mezcalmalbien.com',
  gallery = array['/images/brands/mal-bien/gallery-1.webp', '/images/brands/mal-bien/gallery-2.webp', '/images/brands/mal-bien/gallery-3.webp', '/images/brands/mal-bien/gallery-4.webp']
where slug = 'mal-bien';

insert into public.products (brand_id, name, image, position, active)
select (select id from public.brands where slug = 'mal-bien'), v.name, v.image, v.position, true
from (values
  ('Mal Bien White Label Espadin', '/images/products/mal-bien/white-label-espadin.webp', 10),
  ('Mal Bien White Tape Zacate Limón (Morales)', '/images/products/mal-bien/white-tape-zacate-limon-morales.webp', 20),
  ('Mal Bien Green Tape Espadín (Ramirez)', '/images/products/mal-bien/green-tape-espadin-ramirez.webp', 30),
  ('Mal Bien Black Tape Papalote Joven (Barranca)', '/images/products/mal-bien/black-tape-papalote-joven-barranca.webp', 40),
  ('Mal Bien Black Tape Papalote Joven (Gutierrez)', '/images/products/mal-bien/black-tape-papalote-joven-gutierrez.webp', 50),
  ('Mal Bien Black Tape Papalote Capón (Barranca)', '/images/products/mal-bien/black-tape-papalote-capon-barranca.webp', 60),
  ('Mal Bien Madrecuixe Green Tape (Ramos)', '/images/products/mal-bien/madrecuixe-green-tape-ramos.webp', 70),
  ('Mal Bien Tobaxiche Green Tape (Ramos)', '/images/products/mal-bien/tobaxiche-green-tape-ramos.webp', 80)
) as v(name, image, position)
where not exists (select 1 from public.products p join public.brands b on b.id = p.brand_id where b.slug = 'mal-bien');
