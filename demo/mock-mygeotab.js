// Local preview only: a fake MyGeotab API with made-up drivers, trips and rule events. Never shipped to MyGeotab.
(function () {
  'use strict';
  var DAY = 86400000, now = Date.now(), seed = 11;
  function rand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  var rules = [
    { id: 'RulePostedSpeedingId', name: 'Speeding', baseType: 'Stock' },
    { id: 'RuleHarshBrakingId', name: 'Harsh Braking', baseType: 'Stock' },
    { id: 'RuleJackrabbitStartsId', name: 'Hard Acceleration', baseType: 'Stock' },
    { id: 'RuleHarshCorneringId', name: 'Harsh Cornering', baseType: 'Stock' },
    { id: 'RuleSeatbeltId', name: 'Seat Belt', baseType: 'Stock' },
    { id: 'RuleIdlingId', name: 'Idling', baseType: 'Stock' },
    { id: 'aCustom1', name: 'After Hours Usage', baseType: 'Custom' },
    { id: 'aCustom2', name: 'Yard Speed Over 10 mph', baseType: 'Custom' }
  ];
  var first = ['Casey', 'Jordan', 'Sam', 'Alex', 'Taylor', 'Morgan', 'Riley', 'Jamie', 'Drew', 'Quinn', 'Avery', 'Parker', 'Reese', 'Skyler'];
  var last = ['North', 'South', 'Rivera', 'Kim', 'Reed', 'Lane', 'Stone', 'Brooks', 'Hale', 'Cruz', 'Ford', 'Wells', 'Shaw', 'Ward'];
  var users = first.map(function (f, i) { return { id: 'u' + i, name: 'driver' + i + '@demo.invalid', firstName: f, lastName: last[i], isDriver: true }; });
  var devices = users.map(function (u, i) { return { id: 'd' + i, name: 'Truck ' + String(i + 1).padStart(2, '0') }; });
  // Each driver has a "style": how many events per 100 mi per rule, and some get better or worse over time.
  var style = users.map(function (u, i) { return { risk: 0.15 + rand() * (i % 5 === 0 ? 2.2 : 0.9), trend: (rand() - 0.5) * 1.4, part: i === 13 ? 0.1 : 1 }; });
  var mix = { RulePostedSpeedingId: 1.6, RuleHarshBrakingId: 1, RuleJackrabbitStartsId: 0.8, RuleHarshCorneringId: 0.5, RuleSeatbeltId: 0.3, RuleIdlingId: 1.2, aCustom1: 0.2, aCustom2: 0.3 };
  var trips = [], events = [];
  for (var back = 75; back >= 0; back--) {
    var day = new Date(now - back * DAY); day.setHours(7, 0, 0, 0);
    if (day.getDay() === 0) continue;
    users.forEach(function (u, i) {
      var st = style[i]; if (rand() > 0.85 * st.part) return;
      var legs = 2 + Math.floor(rand() * 3);
      for (var l = 0; l < legs; l++) {
        var t0 = day.getTime() + l * 2.5 * 3600000 + rand() * 3600000;
        if (t0 > now) return;
        var km = 15 + rand() * 90;
        var trip = { id: 't' + trips.length, device: { id: devices[i].id }, driver: { id: u.id }, start: new Date(t0).toISOString(), stop: new Date(t0 + km / 70 * 3600000).toISOString(), distance: km };
        if (i === 6 && rand() < 0.3) trip.driver = 'UnknownDriverId';
        trips.push(trip);
        var age = back / 75, rate = Math.max(0.03, st.risk * (1 + st.trend * (0.5 - age)));
        Object.keys(mix).forEach(function (rid) {
          var expect = rate * mix[rid] * (km * 0.621371) / 100;
          while (rand() < expect) { expect -= 1;
            events.push({ id: 'e' + events.length, rule: { id: rid }, device: { id: devices[i].id }, driver: trip.driver === 'UnknownDriverId' ? { id: 'UnknownDriverId' } : { id: u.id }, activeFrom: new Date(t0 + rand() * 3600000).toISOString(), duration: '00:00:05' });
          }
        });
      }
    });
  }
  var store = [];
  function inRange(r, field, s) { var t = new Date(r[field]).getTime(); return (!s.fromDate || t >= Date.parse(s.fromDate)) && (!s.toDate || t < Date.parse(s.toDate)); }
  function handle(method, p) {
    var s = (p && p.search) || {};
    if (method === 'Get') {
      switch (p.typeName) {
        case 'Rule': return rules;
        case 'User': return s.name ? users.filter(function (u) { return u.name === s.name; }) : users;
        case 'Device': return devices;
        case 'Trip': return trips.filter(function (t) { return inRange(t, 'start', s); });
        case 'ExceptionEvent': return events.filter(function (e) { return (!s.ruleSearch || e.rule.id === s.ruleSearch.id) && inRange(e, 'activeFrom', s); });
        case 'AddInData': return store.filter(function (r) { return r.addInId === s.addInId; });
      }
      return [];
    }
    if (method === 'Add' && p.typeName === 'AddInData') { var rec = JSON.parse(JSON.stringify(p.entity)); rec.id = 'aid' + store.length; store.push(rec); return rec.id; }
    if (method === 'Set' && p.typeName === 'AddInData') { var i = store.findIndex(function (r) { return r.id === p.entity.id; }); store[i] = JSON.parse(JSON.stringify(p.entity)); return null; }
    throw new Error('Mock does not support ' + method + ' ' + p.typeName);
  }
  var driver = /[?&]view=driver/.test(location.search);
  if (driver) window.__fwDemoMe = 'u4';
  window.FwDemoState = driver ? { device: { id: 'd4' } } : {};
  window.FwDemoApi = {
    call: function (method, params, ok, fail) { setTimeout(function () { try { ok(handle(method, params)); } catch (e) { fail(e); } }, 60); },
    getSession: function (cb) { cb({ database: 'demo_fleet', userName: driver ? 'driver4@demo.invalid' : 'manager@demo.invalid' }); }
  };
})();
