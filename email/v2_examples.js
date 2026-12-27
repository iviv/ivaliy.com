// Example emails for the start screen, with made-up DNS answers. Built by tools/build_examples.cjs; don't edit by hand.
(function (root, factory) {
  const examples = factory();
  if (typeof module === 'object' && module.exports) module.exports = examples;
  else root.EmailExamples = examples;
}(typeof self !== 'undefined' ? self : this, function () {
  const messages = {
    "verified": {
      "name": "Example: verified sender",
      "dns": {
        "TXT": {
          "example.com": "v=spf1 ip4:203.0.113.0/24 include:_spf.example.net -all",
          "_spf.example.net": "v=spf1 ip4:192.0.2.0/24 ~all",
          "_dmarc.example.com": "v=DMARC1; p=reject; rua=mailto:dmarc@example.com",
          "_mta-sts.example.com": "v=STSv1; id=20261201",
          "s2026._domainkey.example.com": "v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAp2tf1PCrZdnSd9AA4hURPZx9zSgVvAvxZ/pKOUajjAmXcTmapw65/Vkc72mcuoWVYr+5+gA2MAPykM7KcewU59sY0RJEEyzs5oil4IWmN0CbExYJIXkaNbfAbZ5xTMbB4UJH3L0T7MkR3l+VV7r8FvFd5tQpnBEUuyx9Rcxth+F2atKgK+HrViNpREIn4B3UMS8tv0aNneY9oNRsS2BV4x3cb1MOEzuPMK54xxkrzLsg4u0ID93aPPhFacaL3VYwOqAXzB0ylUx6rd8P5I/yERNJdEvNbEwIX+9sYKbutcd1bw3eWSkifPAzarwwvbEo7/ivq2b/rV+SYwf6HFEtiQIDAQAB"
        },
        "MX": {
          "example.com": "10 mx1.example.com."
        },
        "PTR": {
          "25.113.0.203.in-addr.arpa": "mail-out.example.com."
        },
        "A": {
          "mail-out.example.com": "203.0.113.25"
        }
      },
      "eml": "Delivered-To: sam@example.org\r\nReceived: from mail-out.example.com (mail-out.example.com [203.0.113.25])\r\n by mx.example.org with ESMTPS id a1b2c3\r\n (version=TLS1_3 cipher=TLS_AES_256_GCM_SHA384 bits=256/256)\r\n for <sam@example.org>; Tue, 15 Dec 2026 09:14:05 +0000\r\nAuthentication-Results: mx.example.org;\r\n dkim=pass header.d=example.com header.s=s2026;\r\n spf=pass smtp.mailfrom=bounce@example.com;\r\n dmarc=pass (p=REJECT) header.from=example.com\r\nReturn-Path: <bounce@example.com>\r\nDKIM-Signature: v=1; a=rsa-sha256; c=relaxed/relaxed; d=example.com; s=s2026;\r\n h=From:To:Subject:Date:Message-ID:MIME-Version:Content-Type;\r\n bh=CHjfZ1THwTShrwQPdNQIy7iNT1OCT10gKqor/bl253s=;\r\n b=MYou1Amj32VqeWfeRZhI+DstcFgzbH0g8v7J0LnkwG6bvdA/p0N0/OoXjDe2fpNSJnwmp+\r\n f1nkLCzs+OQiDM/ky43HSoleAYVovokCvpMePm6lSN7vdBgU/aQlKtw+y8IiLXOXgjdCX+\r\n 0vIJYnQFObXuXuIewMe5tpMowXuyKRkjtd2zdr4o3Bxs50miI8M/OgcM/8gFn8ncgnTJuo\r\n J2YGY1quI7BJlLm3TrH8I4SIHaMdYpcBWX8HrRN2r24ePk+D8nduzAo3ZFhgi3xwjeUGL1\r\n OPi1eQKvCvzM9g17V9M2GB9tAVAE5XfnWzBEayL+VZx4wn9pMZf1PocWRG6nVg==\r\nReceived: from app-3.internal (app-3.internal [10.4.2.17])\r\n by mail-out.example.com with ESMTP id q7r8; Tue, 15 Dec 2026 09:14:03 +0000\r\nFrom: Northwind Outdoor <orders@example.com>\r\nTo: Sam Taylor <sam@example.org>\r\nSubject: Your Northwind order has shipped\r\nDate: Tue, 15 Dec 2026 09:14:02 +0000\r\nMessage-ID: <4821.ship@example.com>\r\nMIME-Version: 1.0\r\nContent-Type: multipart/alternative; boundary=\"part\"\r\n\r\n--part\r\nContent-Type: text/plain; charset=utf-8\r\n\r\nYour order has shipped. Track it: https://shop.example.com/track/4821\r\n\r\n--part\r\nContent-Type: text/html; charset=utf-8\r\n\r\n<p>Your order has shipped.</p><p><a href=\"https://shop.example.com/track/4821\">Track your parcel</a></p><p><a href=\"https://example.com/help\">Help centre</a></p>\r\n\r\n--part--\r\n"
    },
    "spoofed": {
      "name": "Example: spoofed sender",
      "dns": {
        "TXT": {
          "example.com": "v=spf1 ip4:203.0.113.0/24 -all",
          "_dmarc.example.com": "v=DMARC1; p=reject; rua=mailto:dmarc@example.com"
        },
        "MX": {
          "example.com": "10 mx1.example.com."
        }
      },
      "eml": "Delivered-To: sam@example.org\r\nReceived: from vps-12.example.net (unknown [198.51.100.77])\r\n by mx.example.org with ESMTP id z9y8x7\r\n for <sam@example.org>; Thu, 17 Dec 2026 03:52:40 +0000\r\nAuthentication-Results: mx.example.org;\r\n dkim=none;\r\n spf=fail smtp.mailfrom=billing@example.com;\r\n dmarc=fail (p=REJECT) header.from=example.com\r\nReturn-Path: <billing@example.com>\r\nReceived: from localhost (localhost [127.0.0.1])\r\n by vps-12.example.net with SMTP id 1; Thu, 17 Dec 2026 03:41:11 +0000\r\nFrom: Northwind Billing <billing@example.com>\r\nReply-To: Accounts <accounts@example.net>\r\nTo: Sam Taylor <sam@example.org>\r\nSubject: Final notice: verify your payment details\r\nDate: Thu, 17 Dec 2026 03:41:10 +0000\r\nMessage-ID: <x91@vps-12.example.net>\r\nMIME-Version: 1.0\r\nContent-Type: multipart/alternative; boundary=\"part\"\r\n\r\n--part\r\nContent-Type: text/plain; charset=utf-8\r\n\r\nYour account will be closed. Verify now: https://example.com/login\r\n\r\n--part\r\nContent-Type: text/html; charset=utf-8\r\n\r\n<p>Your account will be closed in 24 hours.</p><p><a href=\"http://login.example.net/verify?id=88\">https://example.com/login</a></p>\r\n\r\n--part--\r\n"
    },
    "forwarded": {
      "name": "Example: forwarded mail",
      "dns": {
        "TXT": {
          "example.com": "v=spf1 ip4:203.0.113.0/24 -all",
          "lists.example.net": "v=spf1 ip4:192.0.2.0/24 -all",
          "_dmarc.example.com": "v=DMARC1; p=none; rua=mailto:dmarc@example.com",
          "mail._domainkey.example.com": "v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEApRhIgxZIYZNz57BOK0wjwuqs3VVwVlnP9qz2W24CIZULh43qj9a88XZbOI4Aw3N1i/YpQ3kh9d34TrScg2DSeaWs2/rqG45kpc930BECt5jq34z3E7zj5aPNSU+4q+B5yg4z7zTJ+UMEXZ+MehZUl9qp8/6dAxSJXaaE8ioXZN4kpsbyvQbyy3dOJs8MqpPa9qFz/sA4nL2bL/zNe+aL4CcCEUqxYg2fxor72n0oZz/wHNdbwtquRST6WyRag7bgoUlLZa7fT2ccnIDd9Jz3V124Ak/9Z044OGaBDpbcaz8Pa+GLAI+YugwyU6/E6DpQwCoDchyg9VMqjHat+N7HJwIDAQAB"
        },
        "MX": {
          "example.com": "10 mx1.example.com.",
          "lists.example.net": "10 lists.example.net."
        },
        "PTR": {
          "40.2.0.192.in-addr.arpa": "lists.example.net."
        },
        "A": {
          "lists.example.net": "192.0.2.40"
        }
      },
      "eml": "Delivered-To: sam@example.org\r\nReceived: from lists.example.net (lists.example.net [192.0.2.40])\r\n by mx.example.org with ESMTPS id k4m5n6\r\n (version=TLS1_3 cipher=TLS_AES_256_GCM_SHA384 bits=256/256)\r\n for <sam@example.org>; Fri, 18 Dec 2026 17:30:20 +0000\r\nAuthentication-Results: mx.example.org;\r\n dkim=fail header.d=example.com header.s=mail;\r\n spf=pass smtp.mailfrom=hiking-bounces@lists.example.net;\r\n dmarc=fail (p=NONE) header.from=example.com\r\nReturn-Path: <hiking-bounces@lists.example.net>\r\nList-Id: Hiking club <hiking.lists.example.net>\r\nReceived: from mail-out.example.com (mail-out.example.com [203.0.113.25])\r\n by lists.example.net with ESMTPS id c7d8e9; Fri, 18 Dec 2026 17:30:14 +0000\r\nDKIM-Signature: v=1; a=rsa-sha256; c=relaxed/relaxed; d=example.com; s=mail;\r\n h=From:To:Subject:Date:Message-ID:MIME-Version:Content-Type;\r\n bh=mGq/qJJ1aRIAcNdt58S9YCP0mSrBHyDViwkCxVboh/M=;\r\n b=nVk9GGzgEJwg4Wx96s4BFk3qEt3lWQyzaRcX78cPb0N8BYgvwAwC2bffCj9aOAahrBEeEp\r\n OUUgr0K+hx8h4p+5g6uCul4JkVUPC5NsfBND50cQOc8ELcpuBymDSZawNAixoCMPqOpa0P\r\n jZGKb3/K0wgC34+rLhJA7fvu/g4SutboQQjEHOCdMReu7ALVs/Y59bDgqAz7oM6WcNgUrw\r\n gorSp4yp+cVoEsRd+jLdyXNa4icVvgYrqgtt/BUKo1mhlcZi8AK1/WtYJsoq329aVUMzv9\r\n WcXHL2PzdnD0UukLKpMwm+QG6my3Uj/iHZmyEH2QhtPI65JgSY648I32/J+gRA==\r\nFrom: Robin Lee <robin@example.com>\r\nTo: Hiking club <hiking@lists.example.net>\r\nSubject: Winter meeting: 9 January\r\nDate: Fri, 18 Dec 2026 17:30:11 +0000\r\nMessage-ID: <meeting-9jan@example.com>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=utf-8\r\n\r\nThe hall is free on 9 January, so I have booked it for the winter meeting. See you all there.\r\n\r\n-- \r\nHiking club mailing list\r\nhttps://lists.example.net/hiking\r\n"
    }
  };
  const types = { A: 1, PTR: 12, MX: 15, TXT: 16, AAAA: 28 };
  const domains = ['example.com', 'example.net', 'example.org'];

  // What Cloudflare DNS or the domain registry would answer, for the lookups an example makes.
  function respond(id, url) {
    const json = value => new Response(JSON.stringify(value), { status: 200, headers: { 'Content-Type': 'application/json' } });
    if (url.host === 'cloudflare-dns.com') {
      const name = url.searchParams.get('name').toLowerCase();
      const type = url.searchParams.get('type');
      const { dns } = messages[id];
      const data = dns[type]?.[name];
      const known = domains.includes(name) || Object.values(dns).some(records => Object.hasOwn(records, name));
      return json({ Status: known ? 0 : 3, Answer: data ? [{ name, type: types[type], TTL: 300, data: type === 'TXT' ? JSON.stringify(data) : data }] : [] });
    }
    if (url.host === 'rdap.org' && domains.includes(url.pathname.replace('/domain/', ''))) {
      return json({ events: [{ eventAction: 'registration', eventDate: '2014-03-02T00:00:00Z' }] });
    }
    return new Response('', { status: 404 });
  }

  return { messages, respond };
}));
