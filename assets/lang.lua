-- Language builds: the page front matter holds the English text in
-- title / subtitle / description / pagetitle, and translations in the
-- same keys with a language suffix (title-pt, title-es, ...). In the
-- Portuguese and Spanish builds (site-lang: pt / es) use the translation
-- when a page provides one.
function Meta(m)
  local lang = pandoc.utils.stringify(m['site-lang'] or 'en')
  if lang ~= 'en' then
    for _, k in ipairs({ 'title', 'subtitle', 'description', 'pagetitle' }) do
      if m[k .. '-' .. lang] then m[k] = m[k .. '-' .. lang] end
    end
  end
  return m
end
