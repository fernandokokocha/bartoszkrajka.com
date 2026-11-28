module WordpressRedirects
  class Generator < Jekyll::Generator
    def generate(site)
      site.data.fetch("wordpress_redirects").each do |from, to|
        page = Jekyll::PageWithoutAFile.new(site, site.source, from, "index.html")
        page.data.merge!("layout" => "redirect", "redirect_to" => to, "sitemap" => false)
        site.pages << page
      end
    end
  end
end
