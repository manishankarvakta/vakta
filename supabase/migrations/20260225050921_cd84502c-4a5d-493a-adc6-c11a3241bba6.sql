
-- Create plugins table
CREATE TABLE public.plugins (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  price TEXT NOT NULL DEFAULT '৳0',
  original_price TEXT NOT NULL DEFAULT '৳0',
  badge TEXT NOT NULL DEFAULT 'New',
  badge_color TEXT NOT NULL DEFAULT 'bg-primary text-primary-foreground',
  icon TEXT NOT NULL DEFAULT '🔌',
  image_url TEXT,
  zip_url TEXT,
  stars INTEGER NOT NULL DEFAULT 5,
  sales TEXT NOT NULL DEFAULT '0+',
  version TEXT NOT NULL DEFAULT 'v1.0.0',
  features TEXT[] NOT NULL DEFAULT '{}',
  tech_specs TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.plugins ENABLE ROW LEVEL SECURITY;

-- Everyone can read plugins (public marketplace)
CREATE POLICY "Anyone can view plugins"
ON public.plugins FOR SELECT
USING (true);

-- Only authenticated users can insert/update/delete (admin)
CREATE POLICY "Authenticated users can insert plugins"
ON public.plugins FOR INSERT TO authenticated
WITH CHECK (true);

CREATE POLICY "Authenticated users can update plugins"
ON public.plugins FOR UPDATE TO authenticated
USING (true);

CREATE POLICY "Authenticated users can delete plugins"
ON public.plugins FOR DELETE TO authenticated
USING (true);

-- Seed default plugins
INSERT INTO public.plugins (name, tagline, description, price, original_price, badge, badge_color, icon, stars, sales, version, features, tech_specs) VALUES
('WP Smart SEO Pro', 'Rank #1 on Google — Automatically', 'Advanced on-page SEO automation plugin. Auto-generates meta tags, schema markup, XML sitemap, and OpenGraph tags. Designed specifically for high-conversion WordPress sites.', '৳1,499', '৳2,999', 'Best Seller', 'bg-[hsl(40,100%,55%)] text-[hsl(220,20%,10%)]', '🔍', 5, '120+', 'v2.1.0', ARRAY['Auto meta title & description','JSON-LD Schema markup','XML Sitemap generator','OpenGraph & Twitter Cards','Broken link detector','SEO score dashboard'], ARRAY['PHP 7.4+','WP 6.x','Yoast Compatible']),
('WP Speed Booster', 'PageSpeed 95+ Guaranteed', 'One-click performance optimization plugin. Minifies CSS/JS, lazy loads images, enables GZIP compression, and CDN integration for blazing-fast load times.', '৳1,999', '৳3,499', 'Hot', 'bg-[hsl(0,90%,55%)] text-white', '⚡', 5, '85+', 'v1.8.3', ARRAY['CSS & JS minification','Image lazy loading','GZIP compression','Browser caching','CDN integration','Database optimization'], ARRAY['PHP 7.4+','Litespeed Ready','Cloudflare Ready']),
('WP Lead Capture Pro', 'Convert Visitors Into Customers', 'Smart popup & lead capture plugin with exit-intent technology. A/B testing, GDPR compliance, and seamless email integrations with internal analytics.', '৳2,499', '৳4,999', 'New', 'bg-[hsl(170,100%,40%)] text-[hsl(220,20%,10%)]', '🎯', 4, '60+', 'v1.3.0', ARRAY['Exit-intent popups','A/B testing built-in','Email platform integrations','GDPR compliant','Mobile-optimized forms','Analytics dashboard'], ARRAY['PHP 7.4+','AJAX Powered','SMTP Support']),
('WooCommerce Enhancer', 'Supercharge Your WooCommerce Store', 'Adds 20+ powerful features to your WooCommerce store — quick view, wishlist, product comparison, advanced filters, and custom checkout flows.', '৳3,299', '৳5,999', 'Premium', 'bg-primary text-primary-foreground', '🛒', 5, '95+', 'v3.0.1', ARRAY['Quick product view','Wishlist system','Product comparison','Advanced search filters','Custom checkout flow','Abandoned cart recovery'], ARRAY['WC 8.x Compatible','HPOS Ready','PHP 8.1+']);
