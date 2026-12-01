-- In the Portuguese build (site-lang: pt), use the "-pt" version of the
-- page title, description, subtitle and pagetitle when a page provides one.
function Meta(m)
  if pandoc.utils.stringify(m['site-lang'] or '') == 'pt' then
    for _, k in ipairs({ 'title', 'subtitle', 'description', 'pagetitle' }) do
      if m[k .. '-pt'] then m[k] = m[k .. '-pt'] end
    end
  end
  return m
end
