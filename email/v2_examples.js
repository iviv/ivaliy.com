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
          "s2026._domainkey.example.com": "v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAqVf/cxk5UgIIMXYmeIbTwtOlznC/QQD9pa+L6p2PbBavKmFupFYCZXBllPdkEWuAPWuMWJvB10pFLOpop0JSCH9BgBmCX6Z5/yLcZ/w6M45UV9zMPZB7QhSFRoKLeSbmGEMx/6pSX5Rf8ZWalQeUwQHCL9szSFuL40WL3zg/PYoM5taCjq5zdw7mUSrUZoOwdINUfr86Vsv4t56ZCQ0c8+BXeAok8iyfGbK2+k1ZWupQKRyZbFaQLDiMOIT3+63C7BqaJqNtYHGXBqv3Nj38q5KnUXJijIfKGQeNLik4+8/qJCuEudhzPimmFeyQ+u64Yt7OEJSZqLQtYJpEwKQRSwIDAQAB"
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
      "eml": "Delivered-To: sam@example.org\r\nReceived: from mail-out.example.com (mail-out.example.com [203.0.113.25])\r\n by mx.example.org with ESMTPS id a1b2c3\r\n (version=TLS1_3 cipher=TLS_AES_256_GCM_SHA384 bits=256/256)\r\n for <sam@example.org>; Tue, 15 Dec 2026 09:14:05 +0000\r\nAuthentication-Results: mx.example.org;\r\n dkim=pass header.d=example.com header.s=s2026;\r\n spf=pass smtp.mailfrom=bounce@example.com;\r\n dmarc=pass (p=REJECT) header.from=example.com\r\nReturn-Path: <bounce@example.com>\r\nDKIM-Signature: v=1; a=rsa-sha256; c=relaxed/relaxed; d=example.com; s=s2026;\r\n h=From:To:Subject:Date:Message-ID:MIME-Version:Content-Type;\r\n bh=CHjfZ1THwTShrwQPdNQIy7iNT1OCT10gKqor/bl253s=;\r\n b=GyukIhZhKZE6QlHSVtukSsv97iaokdFbAfUYplL1AGU1DYWrYHUP0etN/Yq6WPjOkqYiTB\r\n mo3rGn+jTX4HXAyfMP4StKug43x/M+JGvCY+YcOnTa5/9mURkHJU4cr017gPJ+J1Mhc3Gf\r\n NLzXfitsDKknX4E7fM7eAuGx5GovtdwCiQe35hGMBGwmDov+ddsKQ5A1fQWpOi/X59rlzX\r\n 1G3BdwDIdWIhDbORSQ1smfyLKJS9MilzaDftj1XRDFMncjq5CUR7xV6WRtK650W1HjOpj7\r\n gLCubiQ3KVrrX4iR9KVqUHY9yGB5PBYU4pOraEJOqiOLJL2v4PmxW8b6j+0Tig==\r\nReceived: from app-3.internal (app-3.internal [10.4.2.17])\r\n by mail-out.example.com with ESMTP id q7r8; Tue, 15 Dec 2026 09:14:03 +0000\r\nFrom: Northwind Outdoor <orders@example.com>\r\nTo: Sam Taylor <sam@example.org>\r\nSubject: Your Northwind order has shipped\r\nDate: Tue, 15 Dec 2026 09:14:02 +0000\r\nMessage-ID: <4821.ship@example.com>\r\nMIME-Version: 1.0\r\nContent-Type: multipart/alternative; boundary=\"part\"\r\n\r\n--part\r\nContent-Type: text/plain; charset=utf-8\r\n\r\nYour order has shipped. Track it: https://shop.example.com/track/4821\r\n\r\n--part\r\nContent-Type: text/html; charset=utf-8\r\n\r\n<p>Your order has shipped.</p><p><a href=\"https://shop.example.com/track/4821\">Track your parcel</a></p><p><a href=\"https://example.com/help\">Help centre</a></p>\r\n\r\n--part--\r\n"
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
          "mail._domainkey.example.com": "v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtcnKCk4DBHjCjJ/eBuv8LicZP7q/Lk8QR4XVUNyMaeH9dE6HnMGaWrGC0jjtBdA8AXuBGKKV3Zj9APzzFVDWrwSj7X4SmEDQ5vnZtfmJYeVQc/Um5ZxoXaXfoBNoMw5HunvYuiH3kmSS43s+Rcxr1lWUNKZp9tbntNLUx6szmDG+0m5fJVQeT3k+tzA7vFjXkcNivM1EBrWkGGQYO/nlCSN4aSFgLxnYmj5i5G/ztWGqhPKm4uojgx4R0vDU/fQIDcrB3FxG1553EApO5a7nCxIoSA2QRr2uaGz0neK0Jt6Ds/oGocrI1sQf034eaq742LYcbFAFb5LFLzYm3mp6kQIDAQAB"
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
      "eml": "Delivered-To: sam@example.org\r\nReceived: from lists.example.net (lists.example.net [192.0.2.40])\r\n by mx.example.org with ESMTPS id k4m5n6\r\n (version=TLS1_3 cipher=TLS_AES_256_GCM_SHA384 bits=256/256)\r\n for <sam@example.org>; Fri, 18 Dec 2026 17:30:20 +0000\r\nAuthentication-Results: mx.example.org;\r\n dkim=fail header.d=example.com header.s=mail;\r\n spf=pass smtp.mailfrom=hiking-bounces@lists.example.net;\r\n dmarc=fail (p=NONE) header.from=example.com\r\nReturn-Path: <hiking-bounces@lists.example.net>\r\nList-Id: Hiking club <hiking.lists.example.net>\r\nReceived: from mail-out.example.com (mail-out.example.com [203.0.113.25])\r\n by lists.example.net with ESMTPS id c7d8e9; Fri, 18 Dec 2026 17:30:14 +0000\r\nDKIM-Signature: v=1; a=rsa-sha256; c=relaxed/relaxed; d=example.com; s=mail;\r\n h=From:To:Subject:Date:Message-ID:MIME-Version:Content-Type;\r\n bh=mGq/qJJ1aRIAcNdt58S9YCP0mSrBHyDViwkCxVboh/M=;\r\n b=p25A3he/zPhH53q3MjDCW91BECTQXkS65JgAJ45gL6EunNXu1u6vv9XB3MVcm6Gcbd8oK/\r\n wEZTvgyRg0uanCkPQ5kQEfeXSpynh7XfemA2tVxsCbLtsIIS7wEpvB+qtDh8jQV77kAvfd\r\n Iwb122JBgAlwxdHfOTidl8t6F0Puiyx4JIN6kUrHK947BtTPghwxbo5KuiKA/UN5Y4rgPy\r\n wUSmbH41VLHT8s8SJSnGcxgaQ0XDRvb4phjKlSqdn+4ZkqSQlGz9h5PO7NQ27f77Y/ex8c\r\n 9urjm8An//QdVJ/lLXgEHnksbW9XZ/h0WJsgkNw0d2xwQoezDfSticSPgG3AHw==\r\nFrom: Robin Lee <robin@example.com>\r\nTo: Hiking club <hiking@lists.example.net>\r\nSubject: Winter meeting: 9 January\r\nDate: Fri, 18 Dec 2026 17:30:11 +0000\r\nMessage-ID: <meeting-9jan@example.com>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=utf-8\r\n\r\nThe hall is free on 9 January, so I have booked it for the winter meeting. See you all there.\r\n\r\n-- \r\nHiking club mailing list\r\nhttps://lists.example.net/hiking\r\n"
    },
    "scam": {
      "name": "Example: scam",
      "dns": {
        "TXT": {
          "k7.promo-sb051.example.net": "v=spf1 ip4:198.51.100.0/24 -all"
        },
        "PTR": {
          "61.100.51.198.in-addr.arpa": "k7.promo-sb051.example.net."
        },
        "A": {
          "k7.promo-sb051.example.net": "198.51.100.61"
        }
      },
      "eml": "Delivered-To: sam@example.org\r\nReceived: from k7.promo-sb051.example.net (k7.promo-sb051.example.net [198.51.100.61])\r\n by mx.example.org with ESMTPS id r4s5t6\r\n (version=TLS1_3 cipher=TLS_AES_256_GCM_SHA384 bits=256/256)\r\n for <sam@example.org>; Sun, 20 Dec 2026 06:38:12 +0000\r\nAuthentication-Results: mx.example.org;\r\n dkim=permerror header.d=k7.promo-sb051.example.net header.s=mail;\r\n spf=pass smtp.mailfrom=bounce@k7.promo-sb051.example.net;\r\n dmarc=none header.from=cloud-photos.invalid\r\nReturn-Path: <bounce@k7.promo-sb051.example.net>\r\nReceived: from mail.cloud-photos.invalid ([192.0.2.14])\r\n by mx.example.org with ESMTP id fake01; Sun, 20 Dec 2026 06:37:58 +0000\r\nDKIM-Signature: v=1; a=rsa-sha1; c=relaxed/relaxed; d=k7.promo-sb051.example.net; s=mail;\r\n h=From:To:Subject:Date:Message-ID:MIME-Version:Content-Type;\r\n bh=2jmj7l5rSw0yVb/vlWAYkK/YBwk=;\r\n b=TWFkZSB1cCBmb3IgdGhpcyBleGFtcGxlLCBub3QgYSByZWFsIHNpZ25hdHVyZS4=\r\nFrom: sam <alert-250@cloud-photos.invalid>\r\nTo: sam@example.org\r\nSubject: ACTION REQUIRED: your photos and videos will be deleted today\r\nDate: Sun, 20 Dec 2026 06:37:55 +0000\r\nMessage-ID: <250.148@k7.promo-sb051.example.net>\r\nMIME-Version: 1.0\r\nContent-Type: multipart/alternative; boundary=\"part\"\r\n\r\n--part\r\nContent-Type: text/plain; charset=utf-8\r\n\r\nYour cloud storage is full. Your photos and videos will be deleted today. Keep my photos: https://storage.googleapis.com/example-made-up-bucket/renew.html\r\n\r\n--part\r\nContent-Type: text/html; charset=utf-8\r\n\r\n<h1>Your cloud storage is full</h1><p>Your photos and videos will be deleted today unless you renew.</p><p><a href=\"https://storage.googleapis.com/example-made-up-bucket/renew.html\">Keep my photos</a></p><p><a href=\"https://storage.googleapis.com/example-made-up-bucket/renew.html?unsubscribe\">Unsubscribe</a></p>\r\n\r\n--part--\r\n"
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
