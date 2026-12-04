-- Ana Paula's Figma comment on "Category - Mezcal": add Agave Cenizo and Papalote (Cupreata) to the species list.
-- Draft descriptions, editable from the panel (Catalogue → Categories → Mezcal).
update public.categories
set species = species || $j$[
  {"name": "Agave Cenizo", "description": "Named for the ash-grey tone of its leaves, this wild agave (Agave durangensis) grows on the high plateaus of Durango and Zacatecas."},
  {"name": "Agave Cupreata", "description": "Known as Papalote in Guerrero, this wild agave grows along the Balsas river basin and reproduces almost only from seed."}
]$j$::jsonb
where slug = 'mezcal'
  and not species @> '[{"name": "Agave Cenizo"}]'::jsonb;
