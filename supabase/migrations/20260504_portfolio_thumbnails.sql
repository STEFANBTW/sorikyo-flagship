-- Update portfolio thumbnails with generated assets
UPDATE public.portfolio_cases 
SET thumbnail_url = '/portfolio/luxe-commerce.png' 
WHERE slug = 'luxe-commerce-platform';

UPDATE public.portfolio_cases 
SET thumbnail_url = '/portfolio/fintech-os.png' 
WHERE slug = 'fintech-dashboard-os';

UPDATE public.portfolio_cases 
SET thumbnail_url = '/portfolio/brand-experience.png' 
WHERE slug = 'brand-immersive-experience';

-- Add placeholders for others if needed
UPDATE public.portfolio_cases 
SET thumbnail_url = '/portfolio/brand-experience.png' 
WHERE thumbnail_url IS NULL;
