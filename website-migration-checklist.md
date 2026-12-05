# Website Migration & Redesign SEO Checklist

A comprehensive website migration and redesign checklist designed to help businesses, developers, and SEO professionals protect organic search visibility, preserve valuable content, and minimize technical issues during website transitions.

Developed by [WebHill](https://webhill.ca/), a Canadian SEO, web design, and digital marketing agency.

## About This Checklist

Website migrations can significantly affect search engine visibility, user experience, and lead generation when they are not properly planned.

This checklist provides a structured approach to preparing, launching, and monitoring a website migration.

## 1. Types of Website Migrations

| Migration Type | Description |
| --- | --- |
| Website redesign | Updating website design, content, and user experience |
| Domain migration | Moving a website to a different domain |
| Hosting migration | Moving a website to a new hosting provider |
| CMS migration | Changing the content management system |
| HTTPS migration | Moving from HTTP to HTTPS |
| URL restructuring | Changing website URLs and page hierarchy |
| eCommerce migration | Moving between eCommerce platforms |
| Website consolidation | Combining multiple websites into one |

Each migration requires a strategy based on its technical complexity and potential SEO impact.

## 2. Pre-Migration Planning

- [ ] Define the migration objectives.
- [ ] Document the project scope.
- [ ] Assign responsibilities to developers and SEO specialists.
- [ ] Establish a realistic launch schedule.
- [ ] Identify potential technical risks.
- [ ] Review existing website performance.
- [ ] Document current website functionality.
- [ ] Identify critical business pages.
- [ ] Schedule the migration during a lower-traffic period where possible.
- [ ] Develop an emergency rollback plan.
- [ ] Establish post-launch monitoring procedures.

Avoid changing the domain, CMS, website structure, and content simultaneously unless necessary.

## 3. Existing Website SEO Audit

Before making changes, establish a clear understanding of existing SEO performance.

- [ ] Crawl the existing website.
- [ ] Export all indexable URLs.
- [ ] Export existing XML sitemap URLs.
- [ ] Identify high-performing landing pages.
- [ ] Document organic keyword rankings.
- [ ] Review Google Search Console performance.
- [ ] Export organic traffic data.
- [ ] Identify pages generating qualified leads.
- [ ] Review existing backlinks.
- [ ] Identify pages with valuable external links.
- [ ] Export existing title tags and meta descriptions.
- [ ] Document canonical tags.
- [ ] Review structured data.
- [ ] Identify existing technical SEO issues.
- [ ] Record current Core Web Vitals performance.

For a detailed audit, use our [Technical SEO Audit Checklist](technical-seo-checklist.md).

## 4. SEO Performance Benchmarking

Record important metrics before the migration to evaluate post-launch performance.

| Metric | Recommended Data Source |
| --- | --- |
| Organic traffic | Google Analytics 4 |
| Organic clicks | Google Search Console |
| Search impressions | Google Search Console |
| Keyword rankings | SEO ranking tracking tools |
| Indexed pages | Google Search Console |
| Backlinks | Backlink analysis tools |
| Core Web Vitals | Google Search Console |
| Website conversions | Google Analytics 4 |
| Qualified leads | CRM and call tracking tools |
| Revenue | CRM or eCommerce reporting |

Use comparable reporting periods and consider seasonal changes when evaluating performance.

## 5. Website Backup Checklist

- [ ] Back up all website files.
- [ ] Export the complete website database.
- [ ] Back up images, videos, and downloadable files.
- [ ] Export existing redirect configurations.
- [ ] Document server configuration settings.
- [ ] Export DNS records.
- [ ] Back up website analytics configurations.
- [ ] Document third-party integrations.
- [ ] Store backups in a secure location.
- [ ] Verify that backups can be restored successfully.

Never begin a production website migration without a reliable backup and recovery plan.

## 6. Staging Website Preparation

- [ ] Create a separate development or staging environment.
- [ ] Protect staging websites with password authentication.
- [ ] Prevent premature search engine indexing.
- [ ] Avoid exposing customer information.
- [ ] Use test credentials for payment integrations.
- [ ] Verify website functionality.
- [ ] Review mobile responsiveness.
- [ ] Test navigation and internal links.
- [ ] Validate website forms.
- [ ] Review content and metadata.
- [ ] Confirm website security.
- [ ] Prepare a staging-to-production launch checklist.

Password protection is preferable when staging content should not be publicly accessible.

## 7. Website URL Mapping

Create a complete URL mapping document when existing URLs will change.

### Example Redirect Mapping

| Existing URL | New URL | Action |
| --- | --- | --- |
| /old-furnace-repair/ | /furnace-repair/ | 301 redirect |
| /old-about/ | /about-us/ | 301 redirect |
| /contact/ | /contact/ | No change |
| /old-expired-promotion/ | No relevant replacement | 404 or 410 |
| /old-ac-services/ | /air-conditioning/ | 301 redirect |

These URLs are illustrative examples.

### URL Mapping Checklist

- [ ] Export all existing website URLs.
- [ ] Identify corresponding new URLs.
- [ ] Preserve existing high-performing URLs where possible.
- [ ] Prioritize pages with valuable backlinks.
- [ ] Prioritize pages generating organic leads.
- [ ] Identify discontinued pages.
- [ ] Map changed URLs to relevant replacements.
- [ ] Include important downloadable files.
- [ ] Document redirect requirements.
- [ ] Verify that all important URLs have been reviewed.

## 8. Redirect Implementation

- [ ] Implement permanent 301 or 308 redirects for permanently moved pages.
- [ ] Redirect old URLs directly to their final destinations.
- [ ] Avoid unnecessary redirect chains.
- [ ] Eliminate redirect loops.
- [ ] Avoid redirecting unrelated pages to the homepage.
- [ ] Use appropriate 404 or 410 responses for removed content without replacements.
- [ ] Update internal links to final URLs.
- [ ] Verify HTTPS redirects.
- [ ] Verify www and non-www configurations.
- [ ] Test redirects using a website crawling tool.
- [ ] Monitor redirect errors after launch.

Maintain migration redirects for at least one year where possible, and longer when they remain useful to visitors.

## 9. Website Content Migration

- [ ] Preserve valuable service page content.
- [ ] Preserve useful informational blog content.
- [ ] Review existing keyword targeting.
- [ ] Preserve relevant title tags and meta descriptions.
- [ ] Maintain clear page headings.
- [ ] Transfer authentic customer testimonials.
- [ ] Preserve relevant internal links.
- [ ] Migrate images and downloadable resources.
- [ ] Maintain descriptive image alt text.
- [ ] Remove outdated or inaccurate information.
- [ ] Review new content for quality and relevance.
- [ ] Ensure important content remains accessible on mobile devices.
- [ ] Avoid deleting high-performing content without evaluating its value.

A website redesign should improve user experience without unnecessarily removing content that supports search visibility.

## 10. Website Architecture and Navigation

- [ ] Maintain a logical website hierarchy.
- [ ] Organize services into relevant categories.
- [ ] Create clear navigation menus.
- [ ] Preserve important service and location pages.
- [ ] Improve internal linking.
- [ ] Implement breadcrumb navigation where appropriate.
- [ ] Avoid creating orphan pages.
- [ ] Ensure important pages remain easily accessible.
- [ ] Review footer navigation.
- [ ] Verify mobile navigation.
- [ ] Use descriptive internal link anchor text.

## 11. Hosting and Server Migration

- [ ] Verify the new hosting environment.
- [ ] Confirm adequate server resources.
- [ ] Verify PHP and database compatibility where applicable.
- [ ] Transfer website files and databases.
- [ ] Configure SSL certificates.
- [ ] Review file and directory permissions.
- [ ] Configure server caching.
- [ ] Test the website before changing DNS records.
- [ ] Verify scheduled tasks and cron jobs.
- [ ] Test third-party integrations.
- [ ] Monitor server response times.
- [ ] Confirm website backup configurations.
- [ ] Keep the previous hosting environment available during the transition.

If the domain and website URLs remain unchanged, a hosting migration generally does not require page-level redirects or a Google Search Console Change of Address request.

## 12. DNS and Email Protection

Changing website hosting should not unnecessarily disrupt business email services.

- [ ] Export existing DNS records.
- [ ] Document A and AAAA records.
- [ ] Review CNAME records.
- [ ] Preserve MX records.
- [ ] Preserve SPF records.
- [ ] Preserve DKIM records.
- [ ] Preserve DMARC records.
- [ ] Preserve third-party verification records.
- [ ] Review Cloudflare proxy settings where applicable.
- [ ] Review DNSSEC configuration if changing nameservers.
- [ ] Reduce relevant DNS TTL values before migration where practical.
- [ ] Update only the necessary DNS records.
- [ ] Verify incoming and outgoing business email.
- [ ] Monitor DNS resolution after migration.

### Important DNS Consideration

When a business uses Google Workspace or Microsoft 365 for email, changing the website's hosting IP address generally does not require changing its email-related DNS records.

Always verify the complete DNS configuration before making changes.

## 13. WordPress Migration Checklist

- [ ] Back up WordPress files and databases.
- [ ] Verify WordPress and PHP compatibility.
- [ ] Review wp-config.php settings.
- [ ] Update WordPress site and home URLs when required.
- [ ] Replace outdated URLs safely using serialization-aware tools.
- [ ] Review permalink settings.
- [ ] Verify theme compatibility.
- [ ] Verify plugin compatibility.
- [ ] Check uploaded media files.
- [ ] Review SEO plugin settings.
- [ ] Verify XML sitemap generation.
- [ ] Review existing redirect rules.
- [ ] Review website caching.
- [ ] Check administrator access.
- [ ] Verify scheduled WordPress tasks.
- [ ] Test contact forms and email delivery.
- [ ] Review website security settings.
- [ ] Confirm search engine visibility settings after launch.

Avoid performing untested database replacements directly on a live WordPress website.

## 14. Technical SEO Validation

- [ ] Verify important pages return HTTP 200 responses.
- [ ] Check robots.txt restrictions.
- [ ] Remove unintended noindex directives.
- [ ] Verify canonical tags.
- [ ] Review title tags and meta descriptions.
- [ ] Check page heading structures.
- [ ] Validate structured data.
- [ ] Review mobile usability.
- [ ] Resolve broken internal links.
- [ ] Verify HTTPS implementation.
- [ ] Review duplicate URL variations.
- [ ] Validate XML sitemap URLs.
- [ ] Review server errors.
- [ ] Test JavaScript-dependent website functionality.
- [ ] Ensure search engines can access important content.

### Additional Structured Data Resources

- [Local Business Schema Template](local-business-schema.json)
- [Schema Markup Implementation Guide](schema-markup-guide.md)

## 15. Website Performance and Core Web Vitals

| Metric | Recommended Good Threshold |
| --- | --- |
| Largest Contentful Paint (LCP) | 2.5 seconds or less |
| Interaction to Next Paint (INP) | 200 milliseconds or less |
| Cumulative Layout Shift (CLS) | 0.1 or less |

### Performance Checklist

- [ ] Test important website pages.
- [ ] Optimize image sizes and formats.
- [ ] Minimize unnecessary JavaScript.
- [ ] Optimize CSS delivery.
- [ ] Configure appropriate caching.
- [ ] Review server response times.
- [ ] Optimize website fonts.
- [ ] Review third-party scripts.
- [ ] Prevent unexpected layout shifts.
- [ ] Optimize mobile performance.
- [ ] Compare pre-migration and post-migration performance.

## 16. Analytics and Conversion Tracking

- [ ] Preserve Google Analytics 4 tracking.
- [ ] Verify Google Tag Manager configuration.
- [ ] Preserve Google Search Console verification.
- [ ] Test successful contact form tracking.
- [ ] Test phone call click tracking.
- [ ] Verify appointment booking tracking.
- [ ] Verify Google Ads conversion tracking.
- [ ] Verify remarketing tags where applicable.
- [ ] Review eCommerce purchase tracking.
- [ ] Test CRM integrations.
- [ ] Check for duplicate tracking events.
- [ ] Verify consent management configurations.
- [ ] Confirm that personal customer data is not sent to analytics tools.
- [ ] Validate tracking using debugging tools.

A technically successful migration can still create reporting problems if analytics and conversion tracking are not preserved.

## 17. Local SEO and Google Business Profile

- [ ] Verify the Google Business Profile website link.
- [ ] Update the linked landing page if its URL changes.
- [ ] Preserve accurate business contact information.
- [ ] Maintain relevant service area pages.
- [ ] Verify LocalBusiness structured data.
- [ ] Review business directory listings if the domain changes.
- [ ] Verify website appointment links.
- [ ] Confirm mobile click-to-call functionality.
- [ ] Monitor local keyword rankings.
- [ ] Monitor Google Maps visibility.

For additional guidance, see our [Google Business Profile Optimization Checklist](google-business-profile-checklist.md).

## 18. eCommerce Migration Checklist

- [ ] Export existing product and category URLs.
- [ ] Preserve valuable product descriptions.
- [ ] Map changed product URLs.
- [ ] Map changed collection and category URLs.
- [ ] Verify product availability information.
- [ ] Preserve authentic customer reviews.
- [ ] Validate Product structured data.
- [ ] Test shopping cart functionality.
- [ ] Test payment gateways securely.
- [ ] Verify shipping calculations.
- [ ] Verify applicable tax calculations.
- [ ] Test customer account functionality.
- [ ] Review transactional email delivery.
- [ ] Verify inventory integrations.
- [ ] Update product feeds where required.
- [ ] Review Google Merchant Center configurations.
- [ ] Validate eCommerce conversion tracking.
- [ ] Confirm that customer data and order records are transferred securely.

## 19. Website Launch Day Checklist

Complete these checks immediately before and after launching the website.

- [ ] Confirm that the latest production backup is available.
- [ ] Obtain final project approval.
- [ ] Verify production hosting configuration.
- [ ] Update DNS records where required.
- [ ] Confirm SSL certificate functionality.
- [ ] Remove unintended staging restrictions.
- [ ] Verify production robots.txt.
- [ ] Verify XML sitemap availability.
- [ ] Test all important redirects.
- [ ] Crawl the production website.
- [ ] Verify important service pages.
- [ ] Test desktop and mobile navigation.
- [ ] Test contact forms.
- [ ] Test booking systems.
- [ ] Test phone links.
- [ ] Verify business email delivery.
- [ ] Confirm analytics functionality.
- [ ] Confirm conversion tracking.
- [ ] Check for critical server errors.
- [ ] Submit the updated XML sitemap.
- [ ] Begin post-launch monitoring.

## 20. Google Search Console After Migration

- [ ] Verify ownership of the relevant Search Console properties.
- [ ] Submit the updated XML sitemap.
- [ ] Inspect important landing pages.
- [ ] Review the Page Indexing report.
- [ ] Monitor server and crawling errors.
- [ ] Review canonical URL selections.
- [ ] Monitor organic clicks and impressions.
- [ ] Monitor Core Web Vitals.
- [ ] Review applicable structured data reports.
- [ ] Request indexing for important updated pages where appropriate.

For eligible domain or subdomain changes, use the Google Search Console Change of Address tool after implementing redirects and verifying the required properties.

Do not use the Change of Address tool for a routine hosting migration or website redesign that preserves existing URLs.

## 21. Post-Migration Monitoring Schedule

| Period | Recommended Monitoring |
| --- | --- |
| Launch day | Website availability, redirects, DNS, forms, tracking, and server errors |
| First 48 hours | Crawling, indexing restrictions, website functionality, and email delivery |
| First week | Organic traffic, indexing, redirects, and important landing pages |
| First month | Keyword rankings, conversions, backlinks, and Core Web Vitals |
| Following months | Organic performance, remaining indexing issues, and ongoing optimization |

These monitoring periods are suggested operational milestones, not guaranteed SEO recovery timelines.

## 22. Common Website Migration Mistakes

Avoid the following mistakes:

- Launching without a complete backup.
- Changing URLs without proper redirects.
- Redirecting all removed pages to the homepage.
- Accidentally blocking search engine crawling.
- Leaving production pages with noindex directives.
- Removing valuable service pages.
- Losing existing structured data.
- Publishing broken internal links.
- Forgetting Google Analytics and conversion tracking.
- Overwriting important email DNS records.
- Removing the previous hosting environment too early.
- Ignoring mobile usability.
- Failing to monitor SEO performance after launch.
- Making unnecessary changes to established URLs.
- Forgetting to update advertising landing page URLs.

## 23. Emergency Rollback Planning

Before launching, establish conditions that may require a rollback.

Examples include:

- Website unavailable for an extended period.
- Critical customer-facing functionality failures.
- Widespread server errors.
- Database corruption or missing content.
- Payment processing failures.
- Significant security vulnerabilities.

### Rollback Checklist

- [ ] Document the previous hosting configuration.
- [ ] Maintain verified website backups.
- [ ] Preserve previous DNS records.
- [ ] Identify the responsible technical team.
- [ ] Establish rollback decision criteria.
- [ ] Protect new customer submissions and orders.
- [ ] Document recovery procedures.
- [ ] Verify functionality after restoration.

For websites receiving live orders or customer submissions, ensure new data is preserved before restoring an older database.

Temporary search ranking fluctuations alone are not necessarily a reason to roll back a migration.

## Recommended Free Tools

| Tool | Purpose |
| --- | --- |
| [Google Search Console](https://search.google.com/search-console/) | Crawling, indexing, and search performance |
| [Google Analytics](https://analytics.google.com/) | Traffic and conversion monitoring |
| [Google PageSpeed Insights](https://pagespeed.web.dev/) | Website performance analysis |
| [Google Tag Manager](https://tagmanager.google.com/) | Tracking implementation |
| [Google Rich Results Test](https://search.google.com/test/rich-results) | Structured data testing |
| [Schema Markup Validator](https://validator.schema.org/) | Schema validation |
| [Google Public DNS](https://dns.google/) | DNS record inspection |
| [SSL Labs](https://www.ssllabs.com/ssltest/) | SSL configuration testing |

## Official Website Migration Resources

- [Google Site Moves With URL Changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
- [Google Hosting Migration Guidelines](https://developers.google.com/search/docs/crawling-indexing/site-move-no-url-changes)
- [Google Redirect Guidelines](https://developers.google.com/search/docs/crawling-indexing/301-redirects)
- [Google Search Central](https://developers.google.com/search)

## Additional SEO Resources

- [Technical SEO Audit Checklist](technical-seo-checklist.md)
- [HVAC SEO Checklist](hvac-seo-checklist.md)
- [Google Business Profile Optimization Checklist](google-business-profile-checklist.md)
- [Local Business Schema Template](local-business-schema.json)
- [Local SEO Keyword Research Template](keyword-research-template.csv)
- [Google Ads Negative Keywords List](google-ads-negative-keywords.md)

## About WebHill

WebHill is a Canadian web design and digital marketing agency specializing in SEO-friendly website development, website redesign, website migration, local SEO, technical SEO, and Google Ads management.

Our approach combines modern website design, user experience, technical optimization, and data-driven marketing strategies to help businesses improve their online visibility and generate qualified leads.

Official website: https://webhill.ca/

## Contributing

Contributions are welcome from website developers, SEO professionals, hosting specialists, digital marketers, and business owners.

Open a GitHub issue or submit a pull request to suggest improvements, corrections, or additional migration recommendations.

## License

This resource is available under the [MIT License](LICENSE).

## Disclaimer

This checklist is provided for educational purposes. Website migration requirements vary depending on the hosting environment, CMS, website architecture, and business requirements.

Temporary fluctuations in organic search performance may occur after a migration. Rankings, traffic recovery timelines, and business results are not guaranteed.

Always maintain reliable backups and test significant technical changes before implementing them in a production environment.

---

Part of the [WebHill Local SEO Toolkit](README.md).

Developed and maintained by WebHill, Ontario, Canada.
