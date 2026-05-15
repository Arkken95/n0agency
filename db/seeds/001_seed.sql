insert into modules(id,key,title,required_plan) values
(gen_random_uuid(),'onboarding','Onboarding / Business Profile','free'),
(gen_random_uuid(),'google_business','Google Business','premium'),
(gen_random_uuid(),'reputation','Reputation / Avis','premium') on conflict do nothing;
