// The servers behind an email: every domain it names, followed through DNS to the IPs and the networks that run them.
// This file decides what's on the map and looks it up; v2_render.js draws it.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./v2_dns'), require('./v2_public_suffix'), require('./v2_email_parser').IpAddress);
  else root.ServerMap = factory(root.EmailDns, root.PublicSuffix, root.IpAddress);
}(typeof self !== 'undefined' ? self : this, function (dns, suffixes, ipAddress) {
  // Companies known by the names they use in DNS. The most specific name wins.
  const operators = [
    ['cjm.adobe.com', 'Adobe Journey Optimizer'], ['campaign.adobe.com', 'Adobe Campaign'], ['adobe.com', 'Adobe'], ['adobe.net', 'Adobe'], ['adobeaemcloud.com', 'Adobe Experience Manager'],
    ['bnc.lt', 'Branch'], ['app.link', 'Branch'], ['everestengagement.com', 'Validity Everest'],
    ['pphosted.com', 'Proofpoint'], ['ppe-hosted.com', 'Proofpoint Essentials'], ['mimecast.com', 'Mimecast'], ['iphmx.com', 'Cisco Secure Email'],
    ['barracudanetworks.com', 'Barracuda'], ['messagelabs.com', 'Broadcom Email Security'],
    ['google.com', 'Google'], ['googlemail.com', 'Google'], ['googleusercontent.com', 'Google'], ['googleapis.com', 'Google Cloud'],
    ['mail.protection.outlook.com', 'Microsoft 365'], ['outlook.com', 'Microsoft'], ['azure.com', 'Microsoft Azure'], ['azureedge.net', 'Microsoft Azure'], ['azurefd.net', 'Microsoft Azure'], ['windows.net', 'Microsoft Azure'],
    ['fastly.net', 'Fastly'], ['fastlylb.net', 'Fastly'], ['cloudflare.net', 'Cloudflare'], ['cloudfront.net', 'Amazon CloudFront'], ['amazonaws.com', 'Amazon AWS'],
    ['akamaiedge.net', 'Akamai'], ['akamai.net', 'Akamai'], ['edgekey.net', 'Akamai'], ['edgesuite.net', 'Akamai'], ['akamaized.net', 'Akamai'],
    ['amazonses.com', 'Amazon SES'], ['awstrack.me', 'Amazon SES'], ['sendgrid.net', 'SendGrid'], ['mailgun.org', 'Mailgun'], ['sparkpostmail.com', 'SparkPost'], ['mtasv.net', 'Postmark'],
    ['list-manage.com', 'Mailchimp'], ['mcsv.net', 'Mailchimp'], ['mailchimp.com', 'Mailchimp'], ['mandrillapp.com', 'Mailchimp Transactional'],
    ['exacttarget.com', 'Salesforce Marketing Cloud'], ['exct.net', 'Salesforce Marketing Cloud'], ['sfmc-content.com', 'Salesforce Marketing Cloud'], ['salesforce.com', 'Salesforce'],
    ['klaviyomail.com', 'Klaviyo'], ['klaviyo.com', 'Klaviyo'], ['hubspotemail.net', 'HubSpot'], ['hubspotlinks.com', 'HubSpot'], ['shopify.com', 'Shopify'], ['zendesk.com', 'Zendesk'],
    ['icloud.com', 'Apple iCloud'], ['yahoodns.net', 'Yahoo'], ['zoho.com', 'Zoho Mail'], ['secureserver.net', 'GoDaddy'], ['messagingengine.com', 'Fastmail'], ['protonmail.ch', 'Proton Mail']
  ].sort((a, b) => b[0].length - a[0].length);
  // A mailing can link to dozens of sites. More than this in one group is counted but not looked up.
  const perGroup = 8;
  const exchangesShown = 5;

  const clean = name => dns.normalizeName(String(name ?? ''), true);
  const isIpv4 = text => /^\d{1,3}(\.\d{1,3}){3}$/.test(text) && text.split('.').every(part => Number(part) <= 255);
  const plural = (count, one, many = one + 's') => `${count} ${count === 1 ? one : many}`;

  // The company behind a name, or behind the first alias that names one.
  function operatorOf(names) {
    for (const name of names) {
      const known = operators.find(([domain]) => name === domain || name.endsWith('.' + domain));
      if (known) return known[1];
    }
    return null;
  }

  /* What goes on the map, from what the email says:
     sender { ip, host }, fromDomain, bounceDomain, replyDomain, inboxDomain,
     images [{ host, pixel }], links [{ host, count }], claims [{ host, kind: 'token' | 'text' }]. */
  function collect(input) {
    const nodes = [];
    const add = (group, type, name, role, more = {}) => {
      const host = isIpv4(String(name)) ? String(name) : clean(name);
      if (!host || (!isIpv4(host) && !host.includes('.'))) return;
      const same = nodes.find(node => node.group === group && node.type === type && node.name === host);
      if (same) {
        if (!same.roles.includes(role)) same.roles.push(role);
        return;
      }
      nodes.push({ id: `${group}-${nodes.length}`, group, type, name: host, roles: [role], ...more });
    };

    // The From domain comes first, so the sending server sits next to the inbound mail that often shares its network.
    add('sending', 'A', input.fromDomain, 'From domain');
    const { sender } = input;
    if (sender?.ip) {
      // The name is only what the server called itself, so the IP stands for it until DNS confirms a name.
      const says = clean(sender.host);
      nodes.push({ id: 'sending-ip', group: 'sending', type: 'IP', name: sender.ip, ip: sender.ip, says: says?.includes('.') ? says : null, roles: ['Sending server'], spf: [] });
    }

    add('inbound', 'MX', input.bounceDomain, 'Bounces');
    add('inbound', 'MX', input.replyDomain || input.fromDomain, 'Replies');
    add('inbound', 'MX', input.fromDomain, 'From domain');
    const organization = input.fromDomain && suffixes.registrableDomain(input.fromDomain);
    if (organization && organization !== input.fromDomain) add('inbound', 'MX', organization, 'Main domain');
    add('inbound', 'MX', input.inboxDomain, 'Your inbox');

    // One host can serve both links and images; it's shown once, with its links.
    const hosts = new Map();
    const host = name => {
      const key = String(name || '').toLowerCase().replace(/\.$/, '');
      if (!hosts.has(key)) hosts.set(key, { links: 0, images: 0, pixels: 0 });
      return hosts.get(key);
    };
    for (const link of input.links || []) host(link.host).links += link.count;
    for (const image of input.images || []) host(image.host)[image.pixel ? 'pixels' : 'images']++;
    const ranked = [...hosts].sort(([, a], [, b]) => b.links - a.links || b.images - a.images);
    const roles = { loads: [], links: [] };
    for (const [name, uses] of ranked) {
      const parts = [uses.links && plural(uses.links, 'link'), uses.images && plural(uses.images, 'image'), uses.pixels && (uses.pixels > 1 ? `${uses.pixels} tracking pixels` : 'tracking pixel')].filter(Boolean);
      const role = parts.join(' and ');
      roles[uses.links ? 'links' : 'loads'].push([name, role[0].toUpperCase() + role.slice(1)]);
    }
    const more = {};
    for (const group of ['loads', 'links']) {
      for (const [name, role] of roles[group].slice(0, perGroup)) add(group, 'A', name, role);
      more[group] = Math.max(0, roles[group].length - perGroup);
    }
    // Where tracked links say they go. The tracker decides, so these stay marked as claims.
    const claims = (input.claims || []).filter(claim => !hosts.has(String(claim.host).toLowerCase()));
    const named = [...new Map(claims.map(claim => [String(claim.host).toLowerCase(), claim])).values()];
    for (const claim of named.slice(0, perGroup)) {
      add('claims', 'A', claim.host, claim.kind === 'token' ? 'Inside a tracked link' : 'In the plain-text copy', { claimed: true });
    }
    more.claims = Math.max(0, named.length - perGroup);
    return { nodes, more };
  }

  const settle = promise => promise.then(value => ({ value }), error => ({ error: error.message }));

  // Follows one name to its addresses: { name, type, aliases, ips } or an error.
  async function addresses(name, hooks, type = 'A') {
    const { value, error } = await settle(hooks.chain(name, type));
    if (error) return { name, type, aliases: [], ips: [], error };
    return { name, type, aliases: value.aliases, ips: value.records.filter(type === 'A' ? isIpv4 : ipAddress.parseIpv6), missing: value.missing };
  }

  const sameIp = (a, b) => isIpv4(a) || isIpv4(b) ? a === b : String(ipAddress.parseIpv6(a)) === String(ipAddress.parseIpv6(b));

  function reverseName(ip) {
    if (isIpv4(ip)) return ip.split('.').reverse().join('.') + '.in-addr.arpa';
    return ipAddress.parseIpv6(ip).map(word => word.toString(16).padStart(4, '0')).join('').split('').reverse().join('.') + '.ip6.arpa';
  }

  // Fills in a node: where its name leads, and who runs the IPs at the end. Never rejects.
  async function resolve(node, hooks = { chain: dns.chain, owner: ip => ipAddress.networkOwner(ip) }) {
    const result = { aliases: [], exchanges: [], ips: [], owners: [], operator: null, reverse: null, forward: null, confirmed: null, missing: false, error: null };
    let leads = [];
    if (node.type === 'MX') {
      const { value, error } = await settle(hooks.chain(node.name, 'MX'));
      if (error) return { ...result, error };
      result.aliases = value.aliases;
      result.missing = value.missing;
      const exchanges = value.records.map(record => record.trim().split(/\s+/)).filter(parts => parts.length === 2)
        .map(([priority, target]) => ({ priority: Number(priority), host: clean(target) })).filter(item => item.host).sort((a, b) => a.priority - b.priority);
      result.count = exchanges.length;
      result.exchanges = await Promise.all(exchanges.slice(0, exchangesShown).map(async item => ({ ...item, ...await addresses(item.host, hooks) })));
      leads = result.exchanges;
    } else if (node.type === 'IP') {
      // Whoever runs the IP writes its reverse name, and can write anything. It counts once that name leads back to the IP.
      const { value } = await settle(hooks.chain(reverseName(node.ip), 'PTR'));
      result.reverse = clean(value?.records[0]);
      const name = result.reverse || node.says;
      if (name) result.forward = await addresses(name, hooks, isIpv4(node.ip) ? 'A' : 'AAAA');
      if (result.forward?.ips.some(ip => sameIp(ip, node.ip))) result.confirmed = name;
      leads = [{ name: node.name, aliases: [], ips: [node.ip] }];
    } else if (isIpv4(node.name)) {
      leads = [{ name: node.name, aliases: [], ips: [node.name] }];
    } else {
      const found = await addresses(node.name, hooks);
      Object.assign(result, { aliases: found.aliases, missing: found.missing || false, error: found.error || null });
      leads = [found];
    }
    result.ips = [...new Set(leads.flatMap(lead => lead.ips))];
    // One name's addresses share a network, so its first is enough. Mail servers can be spread over several.
    const asked = [...new Set(leads.map(lead => lead.ips[0]).filter(Boolean))];
    const owners = await Promise.all(asked.map(async ip => ({ ip, info: await hooks.owner(ip).catch(() => null) })));
    for (const { ip, info } of owners) {
      const name = info?.organization || info?.asName || info?.network || 'Unknown network';
      const ips = leads.filter(lead => lead.ips.includes(ip)).flatMap(lead => lead.ips);
      const same = result.owners.find(owner => owner.name === name);
      if (same) {
        same.ips = [...new Set([...same.ips, ...ips])];
        same.asns = [...new Set([...same.asns, ...(info?.asn ? [info.asn] : [])])];
      } else result.owners.push({ name, asn: info?.asn || null, asns: info?.asn ? [info.asn] : [], carrier: info?.asName || null, ips: [...new Set(ips)] });
    }
    // For mail, the servers that take it say more than an alias of the domain's own name.
    result.operator = operatorOf([...result.exchanges.flatMap(item => [item.host, ...item.aliases]), ...(node.type === 'IP' ? [result.confirmed] : [node.name]), ...result.aliases].filter(Boolean));
    return result;
  }

  /* The commands that repeat each step by hand, with what each one answered. They get pasted into a terminal, and the names
     come from an untrusted email, so only plain DNS names and IPs are ever put in one. The resolver is named because
     a home DNS filter can hide trackers. */
  function commands(node, result) {
    const steps = [];
    const dig = (name, type) => `dig +noall +answer @1.1.1.1 ${name} ${type}`;
    const lines = (name, aliases, ends, type) => {
      const names = [name, ...aliases];
      return [...aliases.map((alias, index) => ({ from: names[index], type: 'CNAME', to: alias })), ...ends.map(end => ({ from: names.at(-1), type, to: end }))];
    };
    const follow = (title, { name, type = 'A', aliases, ips, error }) => { if (!isIpv4(name)) steps.push({ title, command: dig(name, type), answers: lines(name, aliases, ips, type), error }); };
    if (node.type === 'MX') {
      steps.push({ title: result.count > 1 ? 'Mail servers' : 'Mail server', command: dig(node.name, 'MX'), answers: lines(node.name, result.aliases, result.exchanges.map(item => item.host), 'MX'), error: result.error });
      result.exchanges.forEach((item, index) => follow(result.exchanges.length > 1 ? `IP of server ${index + 1}` : 'IP of that server', item));
    } else if (node.type === 'IP') {
      const ip = safeIp(node.ip);
      if (ip) steps.push({ title: 'Name of the IP', command: `dig +short @1.1.1.1 -x ${ip}`, answers: result.reverse ? [{ from: ip, type: 'PTR', to: result.reverse }] : [] });
      if (result.forward) follow(result.reverse ? 'IP of that name' : 'IP of the name it uses', result.forward);
      // Each SPF record on the way to the rule that allows the IP, with the part that matched.
      for (const [index, { domain, mechanism }] of node.spf.entries()) if (clean(domain)) steps.push({ title: index ? 'SPF record it points to' : 'SPF record', command: `dig +short @1.1.1.1 ${clean(domain)} TXT`, answers: mechanism ? [{ from: domain, type: 'SPF', to: mechanism }] : [] });
    } else {
      follow('IP of the name', { name: node.name, aliases: result.aliases, ips: result.ips, error: result.error });
    }
    for (const owner of result.owners) {
      const ip = safeIp(owner.ips[0]);
      if (ip) steps.push({ title: result.owners.length > 1 ? `Network of ${ip}` : 'Network of the IP', command: `whois -h whois.cymru.com " -v ${ip}"`, answers: owner.name === 'Unknown network' ? [] : [{ from: ip, type: owner.asn ? 'AS' + owner.asn : 'network', to: owner.carrier || owner.name }],
        note: owner.carrier && owner.carrier !== owner.name ? `Registered to ${owner.name}` : null });
    }
    return steps;
  }

  const safeIp = text => /^[0-9a-f.:]+$/i.test(String(text)) ? String(text) : null;

  // dig +trace starts at the DNS root and stops at each alias, so the whole way takes one command per name.
  function traces(node, result) {
    const trace = (name, type) => `dig +trace +nodnssec ${name} ${type}`;
    if (node.type === 'IP') return result.forward ? [result.forward.name, ...result.forward.aliases].map(name => trace(name, result.forward.type)) : [];
    if (isIpv4(node.name)) return [];
    const first = [node.name, ...result.aliases].map(name => trace(name, node.type));
    return [...first, ...result.exchanges.slice(0, 2).flatMap(item => [item.host, ...item.aliases].map(name => trace(name, 'A')))];
  }

  return { collect, resolve, commands, traces, operatorOf };
}));
