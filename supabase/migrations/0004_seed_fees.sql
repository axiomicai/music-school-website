-- Seed the single fees row.
insert into public.fees (id, hourly_rate, half_hourly_rate, policy_text)
values (
  1,
  80.00,
  45.00,
  'We believe cost should never be a barrier to learning. For dedicated students facing financial hardship, we offer work-trade arrangements — exchange help around the studio for lessons. Reach out and let''s find a path that works.'
)
on conflict (id) do nothing;
