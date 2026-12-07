-- Sample invitation for local testing: open /i/nimesha-kavindu once feature/invitation-page is merged.
insert into public.events
  (slug, status, occasion, template, title, starts_at, venue_name, venue_address, map_url, rsvp_by, package, price_lkr, customer_name)
values
  ('nimesha-kavindu', 'active', 'wedding', 'poruwa-gold', 'Nimesha & Kavindu',
   '2027-02-14 09:42:00+05:30', 'Grand Ballroom', 'Colombo 03',
   'https://maps.google.com/?q=Colombo+03', '2027-01-31', 'classic', 6900, 'Sample customer')
on conflict (slug) do nothing;
