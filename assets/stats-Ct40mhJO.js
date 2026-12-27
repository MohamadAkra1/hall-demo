import{w as e}from"./db-BWW5wOY9.js";async function t(t,n){let r=(await e`
    select count(*)::int invitations, coalesce(sum(max_people),0)::int people,
      coalesce(sum(max_people) filter (where category='regular'),0)::int regular, coalesce(sum(max_people) filter (where category='vip'),0)::int vip,
      count(*) filter (where status='redeemed')::int used, count(*) filter (where status='active')::int unused,
      coalesce(sum(max_people) filter (where status='redeemed'),0)::int "peopleAllowed"
    from invitations where event_id=${n} and status <> 'cancelled'`.execute(t)).rows[0],i=(await e`
    select count(*)::int counted, coalesce(sum(a.actual_count),0)::int entered, coalesce(sum(r.max_people - a.actual_count),0)::int forfeited
    from admission_records a join qr_redemptions r on r.id=a.redemption_id where a.event_id=${n}`.execute(t)).rows[0],a=(await e`
    select (select count(*)::int from seat_assignments where event_id=e.id) "seatsTaken", coalesce(v.seat_count,0) "seatsTotal", e.capacity
    from events e left join floor_plan_versions v on v.id=e.floor_plan_version_id where e.id=${n}`.execute(t)).rows[0],o=(await e`
    select date_bin('15 minutes', redeemed_at, timestamptz '2020-01-01') as at, count(*)::int invitations, sum(max_people)::int people
    from qr_redemptions where event_id=${n} group by 1 order by 1`.execute(t)).rows,s=(await e`select outcome, count(*)::int from scan_attempts where event_id=${n} and outcome <> 'allowed' group by 1`.execute(t)).rows;return{invitations:r.invitations,people:r.people,regular:r.regular,vip:r.vip,used:r.used,unused:r.unused,peopleAllowed:r.peopleAllowed,counted:i.counted,entered:i.entered,forfeited:i.forfeited,uncounted:r.used-i.counted,seatsTaken:a.seatsTaken,seatsTotal:a.seatsTotal,capacity:a.capacity,arrivals:o,denied:s}}async function n(t,n){return(await e`
    select count(*)::int invitations, coalesce(sum(i.max_people),0)::int people, coalesce(sum(i.max_people) filter (where i.category='regular'),0)::int regular,
      coalesce(sum((select count(*) from seat_assignments a where a.invitation_id=i.id)),0)::int seated,
      count(*) filter (where exists (select 1 from share_events h where h.invitation_id=i.id))::int shared
    from invitations i where i.event_id=${n} and i.status <> 'cancelled'`.execute(t)).rows[0]}export{n,t};