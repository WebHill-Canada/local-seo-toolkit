# Technical SEO Audit Checklist

A comprehensive technical SEO audit checklist for website developers, SEO professionals, digital marketers, and business owners looking to improve website performance, search engine accessibility, and organic visibility.

Developed by [WebHill](https://webhill.ca/), a Canadian SEO and web design agency.

## About This Checklist

Technical SEO focuses on improving a website's infrastructure so search engines can discover, crawl, interpret, and index its content.

Use this checklist when launching a new website, auditing an existing website, performing a redesign, or investigating organic search performance issues.

## 1. Website Security and Accessibility

- [ ] Ensure the website uses HTTPS.
- [ ] Verify that the SSL certificate is valid.
- [ ] Redirect HTTP URLs to HTTPS.
- [ ] Resolve mixed-content warnings.
- [ ] Check for broken SSL configurations.
- [ ] Keep the CMS, themes, and plugins updated.
- [ ] Configure regular website backups.
- [ ] Monitor website uptime.
- [ ] Check Google Search Console for security issues.
- [ ] Protect staging websites with authentication.

## 2. Crawlability and Indexability

- [ ] Verify Google Search Console ownership.
- [ ] Review the Page Indexing report.
- [ ] Identify important pages missing from Google's index.
- [ ] Inspect individual URLs using URL Inspection.
- [ ] Check for accidental noindex directives.
- [ ] Review robots.txt restrictions.
- [ ] Resolve server errors affecting important pages.
- [ ] Identify orphan pages.
- [ ] Ensure important content is accessible through internal links.
- [ ] Check for duplicate URL variations.
- [ ] Review Googlebot activity in server logs where available.
- [ ] Ensure important resources are accessible to search engines.

Crawlability and indexability are different. A page can be crawled without being indexed. Blocking a URL through robots.txt does not reliably prevent indexing.

## 3. XML Sitemap Optimization

- [ ] Create an XML sitemap.
- [ ] Submit the sitemap to Google Search Console.
- [ ] Include only canonical URLs intended for indexing.
- [ ] Remove redirected URLs.
- [ ] Remove broken URLs.
- [ ] Remove noindex pages.
- [ ] Ensure sitemap URLs return HTTP 200 responses.
- [ ] Update the sitemap when website content changes.
- [ ] Use accurate lastmod dates where supported.
- [ ] Monitor sitemap processing errors.

An XML sitemap helps search engines discover important content but does not guarantee indexing.

## 4. Robots.txt Optimization

- [ ] Verify that the robots.txt file is accessible.
- [ ] Review all Disallow directives.
- [ ] Ensure important service and location pages are not blocked.
- [ ] Allow access to resources needed to render important content.
- [ ] Include the XML sitemap location where appropriate.
- [ ] Check for accidental restrictions inherited from staging.
- [ ] Review crawler-specific rules.
- [ ] Avoid using robots.txt to protect confidential information.

## 5. URL Structure

- [ ] Use descriptive and readable URLs.
- [ ] Maintain a consistent URL structure.
- [ ] Use hyphens to separate words.
- [ ] Avoid unnecessary URL parameters.
- [ ] Resolve duplicate URL variations.
- [ ] Maintain consistent trailing slash conventions.
- [ ] Consolidate www and non-www versions.
- [ ] Preserve established URLs wherever practical.
- [ ] Configure appropriate redirects when URLs change.

## 6. Canonical Tags

- [ ] Review canonical tags on indexable pages.
- [ ] Use self-referencing canonicals where appropriate.
- [ ] Ensure canonical URLs use the preferred domain.
- [ ] Check that canonical targets are accessible.
- [ ] Avoid contradictory canonical and noindex signals.
- [ ] Resolve duplicate canonical tags.
- [ ] Align sitemap URLs with canonical URLs.
- [ ] Review canonical configurations on pagination and filtered pages.

Canonical tags help search engines identify preferred versions of similar content but are not absolute directives.

## 7. Redirects and HTTP Status Codes

| Status Code | Meaning | Recommended Use |
| --- | --- | --- |
| 200 | Successful response | Active website pages |
| 301 | Permanent redirect | Permanently moved content |
| 302 | Temporary redirect | Temporarily moved content |
| 404 | Not found | Nonexistent content |
| 410 | Gone | Permanently removed content |
| 500 | Internal server error | Investigate and resolve |
| 503 | Service unavailable | Temporary maintenance or outages |

### Redirect Checklist

- [ ] Identify broken internal links.
- [ ] Resolve unintended 404 errors.
- [ ] Identify redirect chains.
- [ ] Eliminate redirect loops.
- [ ] Use permanent redirects for permanently moved pages.
- [ ] Redirect removed pages only to genuinely relevant alternatives.
- [ ] Update internal links to their final destinations.
- [ ] Review redirects following website migrations.
- [ ] Investigate recurring server errors.
- [ ] Monitor soft 404 issues.

## 8. Core Web Vitals

Core Web Vitals measure important aspects of real-world website user experience.

| Metric | Description | Good Threshold |
| --- | --- | --- |
| LCP | Largest Contentful Paint | 2.5 seconds or less |
| INP | Interaction to Next Paint | 200 milliseconds or less |
| CLS | Cumulative Layout Shift | 0.1 or less |

These thresholds should be evaluated at the 75th percentile of real-user visits, separately for mobile and desktop.

### Website Performance Checklist

- [ ] Test pages using Google PageSpeed Insights.
- [ ] Review Core Web Vitals in Google Search Console.
- [ ] Optimize server response times.
- [ ] Enable appropriate website caching.
- [ ] Compress and resize website images.
- [ ] Use modern image formats where appropriate.
- [ ] Minimize unnecessary JavaScript.
- [ ] Reduce render-blocking resources.
- [ ] Optimize CSS delivery.
- [ ] Review third-party scripts.
- [ ] Avoid lazy-loading critical above-the-fold images.
- [ ] Set image width and height attributes.
- [ ] Optimize font loading.
- [ ] Consider a content delivery network where beneficial.

## 9. Mobile Website Optimization

- [ ] Ensure responsive website layouts.
- [ ] Verify that important content is available on mobile devices.
- [ ] Check navigation usability.
- [ ] Ensure buttons and links are easy to interact with.
- [ ] Avoid horizontal scrolling.
- [ ] Check mobile form functionality.
- [ ] Test click-to-call buttons.
- [ ] Review intrusive popups.
- [ ] Optimize mobile loading performance.
- [ ] Test pages on different devices and screen sizes.

## 10. Website Architecture and Internal Linking

- [ ] Maintain a logical website hierarchy.
- [ ] Organize primary services into relevant categories.
- [ ] Create helpful location pages for genuine service areas.
- [ ] Ensure important pages are accessible through navigation.
- [ ] Use descriptive internal link anchor text.
- [ ] Identify and resolve orphan pages.
- [ ] Remove broken internal links.
- [ ] Implement breadcrumb navigation where appropriate.
- [ ] Link relevant blog content to service pages.
- [ ] Avoid unnecessarily deep website structures.
- [ ] Use crawlable HTML links for important navigation.

## 11. HTML and On-Page Technical Elements

- [ ] Write unique and descriptive title tags.
- [ ] Create relevant meta descriptions.
- [ ] Use a clear primary page heading.
- [ ] Maintain a logical heading hierarchy.
- [ ] Add descriptive alt text to meaningful images.
- [ ] Use empty alt attributes for decorative images where appropriate.
- [ ] Verify the correct HTML language declaration.
- [ ] Review viewport configuration.
- [ ] Check for duplicate metadata.
- [ ] Ensure important content is available in rendered HTML.
- [ ] Review JavaScript rendering issues.
- [ ] Use semantic HTML where appropriate.

## 12. Structured Data and Schema Markup

- [ ] Identify relevant Schema.org types.
- [ ] Implement accurate Organization or LocalBusiness markup.
- [ ] Use the most specific applicable business schema type.
- [ ] Add BreadcrumbList structured data where appropriate.
- [ ] Implement Article markup for eligible content.
- [ ] Review Product structured data for eCommerce websites.
- [ ] Avoid misleading ratings and reviews.
- [ ] Ensure structured data reflects actual website content.
- [ ] Resolve conflicting schema markup.
- [ ] Validate structured data before publishing.
- [ ] Monitor applicable enhancement reports in Google Search Console.

### Free Structured Data Resources

- [Local Business JSON-LD Schema Template](local-business-schema.json)
- [Schema Markup Implementation Guide](schema-markup-guide.md)
- [Schema Markup Validator](https://validator.schema.org/)
- [Google Rich Results Test](https://search.google.com/test/rich-results)

Structured data does not guarantee higher rankings or enhanced search results.

## 13. Duplicate Content Management

- [ ] Identify duplicate page titles and descriptions.
- [ ] Review duplicate service and location pages.
- [ ] Identify unnecessary URL parameter variations.
- [ ] Review category and tag archives.
- [ ] Check duplicate product page variations.
- [ ] Consolidate overlapping content where appropriate.
- [ ] Implement accurate canonical tags.
- [ ] Avoid creating low-value doorway pages.
- [ ] Review syndicated content and its indexing requirements.

## 14. Image and Media Optimization

- [ ] Resize images according to display requirements.
- [ ] Compress oversized image files.
- [ ] Use descriptive image filenames.
- [ ] Add meaningful image alt text.
- [ ] Use responsive image sizing.
- [ ] Apply lazy loading to suitable below-the-fold images.
- [ ] Remove references to broken images.
- [ ] Optimize video embeds.
- [ ] Review unnecessary background videos.
- [ ] Include captions and transcripts where appropriate.

## 15. WordPress Technical SEO

- [ ] Verify WordPress search engine visibility settings.
- [ ] Review permalink configuration.
- [ ] Configure a suitable SEO plugin.
- [ ] Avoid conflicting SEO plugins.
- [ ] Review XML sitemap settings.
- [ ] Review category, tag, and author archive indexing.
- [ ] Remove unused plugins and themes where safe.
- [ ] Review database and autoload performance.
- [ ] Configure suitable caching.
- [ ] Monitor plugin compatibility.
- [ ] Verify scheduled backups.
- [ ] Test website changes in a staging environment.
- [ ] Review website security settings.
- [ ] Check canonical and metadata configurations.

## 16. Local SEO Technical Requirements

- [ ] Display accurate business contact information.
- [ ] Link to relevant service and location pages.
- [ ] Maintain consistent public business details.
- [ ] Implement accurate local business structured data.
- [ ] Ensure Google Business Profile links to the appropriate website page.
- [ ] Verify mobile click-to-call functionality.
- [ ] Test appointment and booking integrations.
- [ ] Confirm that location pages represent genuine service coverage.
- [ ] Avoid fake business addresses or misleading location information.

For more detailed local SEO guidance:

- [Google Business Profile Optimization Checklist](google-business-profile-checklist.md)
- [HVAC SEO Checklist](hvac-seo-checklist.md)

## 17. Analytics and Conversion Tracking

- [ ] Configure Google Analytics 4.
- [ ] Verify Google Tag Manager installation where used.
- [ ] Connect Google Search Console.
- [ ] Track successful contact form submissions.
- [ ] Track click-to-call interactions.
- [ ] Track completed bookings where possible.
- [ ] Track online quote submissions where possible.
- [ ] Identify duplicate tracking events.
- [ ] Exclude internal traffic where appropriate.
- [ ] Configure relevant GA4 key events.
- [ ] Test tracking using debugging tools.
- [ ] Verify tracking after website updates.
- [ ] Review applicable privacy and consent requirements.
- [ ] Avoid sending personally identifiable information to analytics platforms.

Distinguish website interactions from qualified leads, confirmed appointments, and completed sales.

## 18. Website Migration and Redesign

Before migrating or redesigning a website:

- [ ] Create a complete website backup.
- [ ] Export existing website URLs.
- [ ] Record important keyword rankings.
- [ ] Document organic traffic and conversion benchmarks.
- [ ] Identify high-performing landing pages.
- [ ] Preserve valuable content and metadata.
- [ ] Create a redirect mapping document.
- [ ] Verify analytics and tracking configurations.
- [ ] Protect the staging environment from public indexing.

After launching:

- [ ] Test all important redirects.
- [ ] Remove unintended indexing restrictions.
- [ ] Verify canonical tags.
- [ ] Submit the updated XML sitemap.
- [ ] Test website forms and booking systems.
- [ ] Confirm conversion tracking.
- [ ] Monitor organic traffic and rankings.
- [ ] Review Google Search Console errors.
- [ ] Check website performance and mobile usability.

## 19. Technical SEO Issue Prioritization

Not every technical issue has the same impact. Prioritize fixes according to business importance, affected pages, and potential impact.

| Priority | Example Issues |
| --- | --- |
| Critical | Site unavailable, accidental noindex, broken important pages, security issues |
| High | Important indexing problems, incorrect redirects, broken conversion tracking |
| Medium | Duplicate metadata, slow pages, internal linking gaps |
| Low | Minor HTML improvements, non-critical warnings, cosmetic URL inconsistencies |

## 20. Monthly Technical SEO Maintenance

- [ ] Review Google Search Console indexing reports.
- [ ] Monitor organic search performance.
- [ ] Review Core Web Vitals.
- [ ] Check broken links and redirects.
- [ ] Monitor server errors.
- [ ] Review sitemap accuracy.
- [ ] Validate important structured data.
- [ ] Test website forms and booking functionality.
- [ ] Review analytics and conversion tracking.
- [ ] Check website security and backups.
- [ ] Document technical changes.
- [ ] Prioritize outstanding optimization opportunities.

## Recommended Free SEO Tools

| Tool | Purpose |
| --- | --- |
| [Google Search Console](https://search.google.com/search-console/) | Indexing and organic search performance |
| [Google PageSpeed Insights](https://pagespeed.web.dev/) | Website performance and Core Web Vitals |
| [Google Analytics](https://analytics.google.com/) | Website traffic and conversion analysis |
| [Google Tag Manager](https://tagmanager.google.com/) | Website tracking management |
| [Google Rich Results Test](https://search.google.com/test/rich-results) | Structured data eligibility testing |
| [Schema Markup Validator](https://validator.schema.org/) | Schema.org validation |
| [Lighthouse](https://developer.chrome.com/docs/lighthouse/) | Website performance and quality audits |
| [Google Search Central](https://developers.google.com/search) | Official search engine documentation |

## Official Technical References

- [Google Search Technical Requirements](https://developers.google.com/search/docs/essentials/technical)
- [Technical SEO Best Practices](https://developers.google.com/search/docs/fundamentals/get-started)
- [Canonical URL Guidelines](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Core Web Vitals Documentation](https://web.dev/articles/vitals)

## About WebHill

WebHill is a Canadian SEO and web design agency specializing in technical SEO, local SEO, website development, Google Ads, and lead generation strategies.

Our approach combines technical website optimization with customer-focused design and data-driven digital marketing to help businesses improve online visibility and generate qualified leads.

Official website: https://webhill.ca/

## Contributing

Contributions are welcome from developers, SEO professionals, digital marketers, and business owners.

Open an issue or submit a pull request to suggest improvements, corrections, or additional technical SEO recommendations.

## License

This resource is available under the [MIT License](LICENSE).

## Disclaimer

This checklist is provided for educational purposes. Technical SEO recommendations should be evaluated according to individual website requirements.

Search engine indexing, rankings, and business results are not guaranteed. Always back up your website and test significant technical changes before implementing them in a production environment.

---

Part of the [WebHill Local SEO Toolkit](README.md).

Developed and maintained by WebHill, Ontario, Canada.
