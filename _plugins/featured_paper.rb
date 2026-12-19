# Resolve homepage credits from the same records as Jekyll Scholar.
require 'bibtex'

module FeaturedPaper
  def featured_paper(key)
    site = @context.registers[:site]
    library = @context.registers[:featured_library] ||= BibTeX.open(site.in_source_dir('_bibliography', 'papers.bib'))
    entry = library[key] or raise "Unknown featured paper #{key}"
    {
      'title' => entry.title.to_s,
      'authors' => entry.author.map { |a| [a.first, a.last].compact.join(' ') },
      'cofirst' => entry[:cofirst].to_s.to_i,
      'venue' => entry.abbr.to_s,
      'year' => entry.year.to_s,
      'url' => entry[:html].to_s
    }
  end
end

Liquid::Template.register_filter(FeaturedPaper)
