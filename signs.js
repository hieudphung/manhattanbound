// Shared sign and diagram markup. Visual styling lives in styles.css.
// Uses the shared safe() HTML-escaping helper defined in app.js.
function routeBullet(route) {
  const family = route === '7' ? 'flushing' : route === 'E' ? 'eighth' : route === 'R' ? 'broadway' : route === 'S' ? 'shuttle' : 'lexington';
  return `<span class="route-bullet route-${family}">${safe(route)}</span>`;
}
function renderSign(q, option) {
  if (q.type === 'airport') return renderAirportSign(option);
  if (q.type === 'street') {
    return `<span class="sign-scene street-scene"><span class="street-sign"><span>${safe(option.street)}</span><span class="street-suffix">ST</span></span></span>`;
  }
  if (q.type === 'station') {
    return `<span class="sign-scene station-scene"><span class="subway-sign station-sign">${option.lines.map(line => `<span>${safe(line)}</span>`).join('')}</span></span>`;
  }
  return `<span class="sign-scene"><span class="subway-sign direction-sign"><span class="sign-destination">${option.lines.map(line => `<span>${safe(line)}</span>`).join('')}</span><span class="sign-services"><span class="route-bullets">${option.routes.map(routeBullet).join('')}</span>${option.service ? `<span class="service-label">${safe(option.service)}</span>` : ''}</span></span></span>`;
}
function renderAirportSign(option) {
  return `<span class="sign-scene"><span class="airport-sign"><span class="airport-row"><span class="airport-location">${safe(option.location)}</span><span><span class="airport-heading">${safe(option.heading)}</span><span class="airport-routes">${option.busRoutes.map(safe).join(' / ')}</span></span></span></span></span>`;
}

function lessonSign(type, option) {
  if (type === 'route-id') return `<span class="sign-scene"><span class="subway-sign route-id-sign"><span class="route-bullets">${option.routes.map(routeBullet).join('')}</span><strong>${safe(option.sub)}</strong></span></span>`;
  if (type === 'service-board') return `<span class="sign-scene"><span class="subway-sign service-board"><span class="route-bullets">${option.routes.map(routeBullet).join('')}</span><strong>${safe(option.direction)}</strong><span>${safe(option.service)}</span><span class="board-stops"><span>Next stops</span>${option.stops.map(stop => `<span>${safe(stop)}</span>`).join('')}</span></span></span>`;
  if (type === 'display') return `<span class="lesson-action destination-display"><strong>${safe(option.title)}</strong><span>${safe(option.sub)}</span></span>`;
  if (type === 'exit' || type === 'transfer') return `<span class="sign-scene"><span class="subway-sign direction-sign ${option.exit ? 'exit-sign' : ''}"><span class="sign-destination">${option.exit ? '<span>Exit</span>' : ''}${option.lines.filter(line => !option.exit || line !== 'Exit').map(line => `<span>${safe(line)}</span>`).join('')}</span><span class="route-bullets">${option.routes.map(routeBullet).join('')}</span></span></span>`;
  if (type === 'bus') {
    return `<span class="sign-scene"><span class="lesson-bus-sign"><span class="lesson-bus-heading"><strong>${safe(option.title)}</strong><span>${safe(option.sub)}</span></span><span class="lesson-bus-destination">${safe(option.destination)}</span></span></span>`;
  }
  if (type === 'action') {
    return `<span class="lesson-action"><strong>${safe(option.title)}</strong><span>${safe(option.sub)}</span></span>`;
  }
  return renderSign({type}, option);
}
function lessonVisual(visual) {
  if (visual.kind === 'pattern') return `<div class="stop-pattern" role="group" aria-label="Northbound weekday daytime stop patterns"><div><strong>6 Local</strong><ol><li>Grand Central-42 St</li><li>51 St</li><li>59 St</li></ol></div><div><strong>4 / 5 Express</strong><ol><li>Grand Central-42 St</li><li>59 St</li></ol></div></div>`;
  if (visual.kind === 'stops') return `<div class="route-strip"><strong>${safe(visual.heading)}</strong><ol>${visual.stops.map(stop => `<li>${safe(stop)}</li>`).join('')}</ol></div>`;
  if (visual.kind === 'street-map') return streetMap(visual.startStreet);
  if (visual.kind === 'station-exits') return stationExitMap();
  if (visual.kind === 'onboard') return onboardDisplay(visual);
  if (visual.kind === 'signs') return `<div class="lesson-examples" style="--example-count:${visual.options.length}">${visual.options.map(o => `<div class="lesson-example" role="img" aria-label="${safe(o.title + ' ' + o.sub)}">${lessonSign(visual.type, o)}</div>`).join('')}</div>`;
  if (visual.kind === 'journey') return `<ol class="journey-steps" aria-label="Travel sequence">${visual.stops.map((stop, i) => `<li><span class="journey-number" aria-hidden="true">${i + 1}</span><span>${safe(stop)}</span></li>`).join('')}</ol>`;
  if (visual.kind === 'payment') return `<div class="omny-example"><svg viewBox="0 0 240 165" role="img" aria-label="Illustration of a card tapping an OMNY reader"><rect x="20" y="34" width="150" height="116" rx="8" fill="#171717"/><text x="36" y="61" fill="white" font-family="Arial,sans-serif" font-size="20" font-weight="bold">OMNY</text><rect x="36" y="72" width="118" height="58" rx="3" fill="#005da8"/><path d="M83 91q12 10 0 21m10-28q20 17 0 35" fill="none" stroke="white" stroke-width="4"/><rect x="136" y="12" width="86" height="54" rx="6" fill="#f8cd62" stroke="#005da8" stroke-width="2"/><path d="M148 25h20m-20 9h12" stroke="#005da8" stroke-width="3"/></svg><div><strong>Tap. Wait for confirmation. Enter.</strong><p>Contactless bank card, supported phone or watch, or a funded OMNY Card.</p></div></div>`;
  return `<div class="service-diagram"><div class="service-symbols"><span>${routeBullet('7')} Circle: local</span><span><span class="lesson-diamond"><span>7</span></span> Diamond: express</span></div><div class="service-path"><strong>6 Local</strong><ol><li>Grand Central</li><li>51 St</li><li>59 St</li></ol></div><div class="service-path"><strong>4 / 5 Express</strong><ol><li>Grand Central</li><li class="skipped-stop">Skips 51 St</li><li>59 St</li></ol></div></div>`;
}

function streetMap(startStreet = 52) {
  const y = startStreet === 51 ? 200 : 135;
  return `<svg class="street-map" viewBox="0 0 640 250" role="img" aria-label="North is up. East 53rd, 52nd and 51st Streets run horizontally. Lexington, Third and Second Avenues run vertically, in that west-to-east order. You are at East ${startStreet} St and Lexington. Hotel 206 is on East 52nd just east of Third Avenue.">
    <rect width="640" height="250" fill="#fff4d7"/>
    <g stroke="#c5c1b4" stroke-width="12"><path d="M120 40V225M320 40V225M545 40V225M50 70H590M50 135H590M50 200H590"/></g>
    <g fill="#005da8" font-family="Arial,sans-serif" font-size="15" font-weight="bold"><text x="70" y="32">Lexington Av</text><text x="290" y="32">3 Av</text><text x="525" y="32">2 Av</text><text x="12" y="61">E 53 St</text><text x="12" y="126">E 52 St</text><text x="12" y="191">E 51 St</text><text x="601" y="37">N</text><text x="601" y="58">&#8593;</text></g>
    <circle cx="120" cy="${y}" r="10" fill="#005da8"/><text x="100" y="${y + 29}" fill="#005da8" font-size="15">You</text>
    <rect x="355" y="124" width="22" height="22" fill="#005da8"/><text x="385" y="117" fill="#005da8" font-size="15">Hotel 206</text>
  </svg>`;
}

function onboardDisplay(visual) {
  return `<div class="onboard-display" role="group" aria-label="Onboard route display"><div class="onboard-heading">${routeBullet(visual.route)}<strong>${safe(visual.direction)} &middot; Between stations</strong></div><ol><li><span>Departed</span><strong>${safe(visual.previous)}</strong></li><li><span>Next stop</span><strong>${safe(visual.next)}</strong></li><li><span>Following stop</span><strong>${safe(visual.following)}</strong></li></ol><p>Doors closed</p></div>`;
}
function stationExitMap() {
  return `<figure class="station-exit-figure"><figcaption>Hypothetical station diagram &middot; Study markers only</figcaption><svg class="station-exit-map" viewBox="0 0 640 250" role="img" aria-label="Hypothetical exits, not verified MTA locations. North is up. Lexington Avenue runs vertically. East 53rd, 52nd and 51st Streets run horizontally from top to bottom. Study exit A is at Lexington and East 51st, B at Lexington and East 52nd, C at Lexington and East 53rd."><rect width="640" height="250" fill="#fff4d7"/><g stroke="#c5c1b4" stroke-width="12"><path d="M310 40V225M100 70H550M100 135H550M100 200H550"/></g><g fill="#005da8" font-family="Arial,sans-serif" font-size="17" font-weight="bold"><text x="240" y="32">Lexington Av</text><text x="90" y="60">E 53 St</text><text x="90" y="125">E 52 St</text><text x="90" y="190">E 51 St</text><text x="590" y="35">N</text><text x="590" y="58">&#8593;</text></g>${[['C',70],['B',135],['A',200]].map(([label,y]) => `<g><circle cx="310" cy="${y}" r="17" fill="#005da8"/><text x="310" y="${y+6}" fill="white" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="bold">${label}</text><text x="345" y="${y+6}" fill="#005da8" font-family="Arial,sans-serif" font-size="17">Study exit ${label}</text></g>`).join('')}</svg></figure>`;
}
