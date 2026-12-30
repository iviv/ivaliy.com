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
          "as64500.asn.cymru.com": "64500 | US | example | 2014-03-02 | NORTHWIND - Northwind Outdoor, US",
          "as64501.asn.cymru.com": "64501 | US | example | 2014-03-02 | EXAMPLE-HOST - Example Hosting, US",
          "as64502.asn.cymru.com": "64502 | US | example | 2014-03-02 | EXAMPLE-VPS - Example Cheap Servers, US",
          "example.com": "v=spf1 ip4:203.0.113.0/24 include:_spf.example.net -all",
          "_spf.example.net": "v=spf1 ip4:192.0.2.0/24 ~all",
          "_dmarc.example.com": "v=DMARC1; p=reject; rua=mailto:dmarc@example.com",
          "_mta-sts.example.com": "v=STSv1; id=20261201",
          "s2026._domainkey.example.com": "v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAugFLQ7ACVR0oA2/yMBLkF69sJ9Uiol1dT1QJ4NzZaXaLGpZGZ9HF931a5I/at6xGmfqLQGfgbc2sVZMpPQI5Ji1X2f1W8SQXCKUIwKv5YyozZ4S/DknHp6gfaBXa9F5ev0zV51pKKU1OAgcjLpf0lif4j20Zv6kTYtLgXK3AyzxoqqyEIwdhyJldYFo9Qjag7t7gfpcgBlpSoF8b/2jxliemhXl/hd5Uk6QkEq155yGjIc9xeZ3RxJ4Wk1cJ/OlWQ7a0T2v9ZsPOe6WBXfuaNbez0NiSPx4t41vNhK5Xmhk301qzZWCCjCeHH8PJhY/R3M4+yqmiRO2HALB/Y7HL7wIDAQAB",
          "10.113.0.203.origin.asn.cymru.com": "64500 | 203.0.113.0/24 | US | example | 2014-03-02",
          "26.113.0.203.origin.asn.cymru.com": "64500 | 203.0.113.0/24 | US | example | 2014-03-02",
          "80.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "90.100.51.198.origin.asn.cymru.com": "64502 | 198.51.100.0/24 | US | example | 2014-03-02",
          "10.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "25.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "26.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "200.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "25.113.0.203.origin.asn.cymru.com": "64500 | 203.0.113.0/24 | US | example | 2014-03-02"
        },
        "MX": {
          "example.org": "10 mx.example.org.",
          "example.net": "10 mx.example.net.",
          "example.com": "10 mx1.example.com."
        },
        "PTR": {
          "25.113.0.203.in-addr.arpa": "mail-out.example.com."
        },
        "A": {
          "example.com": "203.0.113.10",
          "mx1.example.com": "203.0.113.26",
          "stores.example.net": "192.0.2.80",
          "login.example.net": "198.51.100.90",
          "example.net": "192.0.2.10",
          "mx.example.org": "192.0.2.25",
          "mx.example.net": "192.0.2.26",
          "storage.googleapis.com": "192.0.2.200",
          "mail-out.example.com": "203.0.113.25"
        },
        "CNAME": {
          "shop.example.com": "stores.example.net"
        }
      },
      "eml": "Delivered-To: sam@example.org\r\nReceived: from mail-out.example.com (mail-out.example.com [203.0.113.25])\r\n by mx.example.org with ESMTPS id a1b2c3\r\n (version=TLS1_3 cipher=TLS_AES_256_GCM_SHA384 bits=256/256)\r\n for <sam@example.org>; Tue, 15 Dec 2026 09:14:05 +0000\r\nAuthentication-Results: mx.example.org;\r\n dkim=pass header.d=example.com header.s=s2026;\r\n spf=pass smtp.mailfrom=bounce@example.com;\r\n dmarc=pass (p=REJECT) header.from=example.com\r\nReturn-Path: <bounce@example.com>\r\nDKIM-Signature: v=1; a=rsa-sha256; c=relaxed/relaxed; d=example.com; s=s2026;\r\n h=From:To:Subject:Date:Message-ID:MIME-Version:Content-Type;\r\n bh=CHjfZ1THwTShrwQPdNQIy7iNT1OCT10gKqor/bl253s=;\r\n b=jgHK7u56GrEO5DDlxpAO9AFeVTR7Ij48UY4KqtM8Q7U4oR0q334kPp2pTI6JjWcxJMkIhU\r\n ZXkHV54ydXlJsBzqhnJnFt7+mNY5UIVYBEQsLqwM2pzazLFTjfad7WcjguT5/5B7+NMeA9\r\n /WrOwoa+uRyIo6fgOsnBtA8B3xKdVpXOXJpjBsqVl4supjk0OFksECT/++ckoCldlprFdo\r\n VkpsWVwGM+G7Iov3dRWmM57k92m/a87CBtsUod/D6CbMHaT5spD5Y7weZ9UR95ziUx2CBk\r\n OMRq8TXLSJUk6O8AfuUSLStcVlX09IuuQ4jrMbqFLqlDU5k+6GBom2kkGzSQJw==\r\nReceived: from app-3.internal (app-3.internal [10.4.2.17])\r\n by mail-out.example.com with ESMTP id q7r8; Tue, 15 Dec 2026 09:14:03 +0000\r\nFrom: Northwind Outdoor <orders@example.com>\r\nTo: Sam Taylor <sam@example.org>\r\nSubject: Your Northwind order has shipped\r\nDate: Tue, 15 Dec 2026 09:14:02 +0000\r\nMessage-ID: <4821.ship@example.com>\r\nMIME-Version: 1.0\r\nContent-Type: multipart/alternative; boundary=\"part\"\r\n\r\n--part\r\nContent-Type: text/plain; charset=utf-8\r\n\r\nYour order has shipped. Track it: https://shop.example.com/track/4821\r\n\r\n--part\r\nContent-Type: text/html; charset=utf-8\r\n\r\n<p>Your order has shipped.</p><p><a href=\"https://shop.example.com/track/4821\">Track your parcel</a></p><p><a href=\"https://example.com/help\">Help centre</a></p>\r\n\r\n--part--\r\n"
    },
    "spoofed": {
      "name": "Example: spoofed sender",
      "dns": {
        "TXT": {
          "as64500.asn.cymru.com": "64500 | US | example | 2014-03-02 | NORTHWIND - Northwind Outdoor, US",
          "as64501.asn.cymru.com": "64501 | US | example | 2014-03-02 | EXAMPLE-HOST - Example Hosting, US",
          "as64502.asn.cymru.com": "64502 | US | example | 2014-03-02 | EXAMPLE-VPS - Example Cheap Servers, US",
          "example.com": "v=spf1 ip4:203.0.113.0/24 -all",
          "_dmarc.example.com": "v=DMARC1; p=reject; rua=mailto:dmarc@example.com",
          "10.113.0.203.origin.asn.cymru.com": "64500 | 203.0.113.0/24 | US | example | 2014-03-02",
          "26.113.0.203.origin.asn.cymru.com": "64500 | 203.0.113.0/24 | US | example | 2014-03-02",
          "80.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "90.100.51.198.origin.asn.cymru.com": "64502 | 198.51.100.0/24 | US | example | 2014-03-02",
          "10.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "25.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "26.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "200.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "77.100.51.198.origin.asn.cymru.com": "64502 | 198.51.100.0/24 | US | example | 2014-03-02"
        },
        "MX": {
          "example.org": "10 mx.example.org.",
          "example.net": "10 mx.example.net.",
          "example.com": "10 mx1.example.com."
        },
        "CNAME": {
          "shop.example.com": "stores.example.net"
        },
        "PTR": {
          "25.113.0.203.in-addr.arpa": "mail-out.example.com."
        },
        "A": {
          "example.com": "203.0.113.10",
          "mx1.example.com": "203.0.113.26",
          "stores.example.net": "192.0.2.80",
          "login.example.net": "198.51.100.90",
          "example.net": "192.0.2.10",
          "mx.example.org": "192.0.2.25",
          "mx.example.net": "192.0.2.26",
          "storage.googleapis.com": "192.0.2.200"
        }
      },
      "eml": "Delivered-To: sam@example.org\r\nReceived: from vps-12.example.net (unknown [198.51.100.77])\r\n by mx.example.org with ESMTP id z9y8x7\r\n for <sam@example.org>; Thu, 17 Dec 2026 03:52:40 +0000\r\nAuthentication-Results: mx.example.org;\r\n dkim=none;\r\n spf=fail smtp.mailfrom=billing@example.com;\r\n dmarc=fail (p=REJECT) header.from=example.com\r\nReturn-Path: <billing@example.com>\r\nReceived: from localhost (localhost [127.0.0.1])\r\n by vps-12.example.net with SMTP id 1; Thu, 17 Dec 2026 03:41:11 +0000\r\nFrom: Northwind Billing <billing@example.com>\r\nReply-To: Accounts <accounts@example.net>\r\nTo: Sam Taylor <sam@example.org>\r\nSubject: Final notice: verify your payment details\r\nDate: Thu, 17 Dec 2026 03:41:10 +0000\r\nMessage-ID: <x91@vps-12.example.net>\r\nMIME-Version: 1.0\r\nContent-Type: multipart/alternative; boundary=\"part\"\r\n\r\n--part\r\nContent-Type: text/plain; charset=utf-8\r\n\r\nYour account will be closed. Verify now: https://example.com/login\r\n\r\n--part\r\nContent-Type: text/html; charset=utf-8\r\n\r\n<p>Your account will be closed in 24 hours.</p><p><a href=\"http://login.example.net/verify?id=88\">https://example.com/login</a></p>\r\n\r\n--part--\r\n"
    },
    "forwarded": {
      "name": "Example: forwarded mail",
      "dns": {
        "TXT": {
          "as64500.asn.cymru.com": "64500 | US | example | 2014-03-02 | NORTHWIND - Northwind Outdoor, US",
          "as64501.asn.cymru.com": "64501 | US | example | 2014-03-02 | EXAMPLE-HOST - Example Hosting, US",
          "as64502.asn.cymru.com": "64502 | US | example | 2014-03-02 | EXAMPLE-VPS - Example Cheap Servers, US",
          "example.com": "v=spf1 ip4:203.0.113.0/24 -all",
          "lists.example.net": "v=spf1 ip4:192.0.2.0/24 -all",
          "_dmarc.example.com": "v=DMARC1; p=none; rua=mailto:dmarc@example.com",
          "mail._domainkey.example.com": "v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEApIyMcvwV5/2FSIvo1j2cnnIjjuP91BAbBuVVHhGbR8S9jdiuv7fL7lOy6Kb7m164pzdiUm4aYV5leu43ZuIxOPbWFoZXziLcOy4ywW01KBy5lz4SR2qR67Ivnj+//WM3HDQUuoN6KptvW21GsGI+Y/pPY2mcu2HL/bM08eCILoSX7lD36z2h0vFqZ0mmgEbWJ22BucBzzror2xqHm+tP41lGyrgPjtqpvHjSEbR7JNnZb90s5/CkmcFW5un5CNOWOiK/rJ/+qDhQNSOzx0JTcD20T4Wb1Yse1fcZPBibDQWom888f1fHDPrQRutXORsYDvVPVXRUIcKu3C3RrsgUZwIDAQAB",
          "10.113.0.203.origin.asn.cymru.com": "64500 | 203.0.113.0/24 | US | example | 2014-03-02",
          "26.113.0.203.origin.asn.cymru.com": "64500 | 203.0.113.0/24 | US | example | 2014-03-02",
          "80.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "90.100.51.198.origin.asn.cymru.com": "64502 | 198.51.100.0/24 | US | example | 2014-03-02",
          "10.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "25.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "26.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "200.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "40.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "25.113.0.203.origin.asn.cymru.com": "64500 | 203.0.113.0/24 | US | example | 2014-03-02"
        },
        "MX": {
          "example.org": "10 mx.example.org.",
          "example.net": "10 mx.example.net.",
          "example.com": "10 mx1.example.com.",
          "lists.example.net": "10 lists.example.net."
        },
        "PTR": {
          "25.113.0.203.in-addr.arpa": "mail-out.example.com.",
          "40.2.0.192.in-addr.arpa": "lists.example.net."
        },
        "A": {
          "example.com": "203.0.113.10",
          "mx1.example.com": "203.0.113.26",
          "stores.example.net": "192.0.2.80",
          "login.example.net": "198.51.100.90",
          "example.net": "192.0.2.10",
          "mx.example.org": "192.0.2.25",
          "mx.example.net": "192.0.2.26",
          "storage.googleapis.com": "192.0.2.200",
          "lists.example.net": "192.0.2.40"
        },
        "CNAME": {
          "shop.example.com": "stores.example.net"
        }
      },
      "eml": "Delivered-To: sam@example.org\r\nReceived: from lists.example.net (lists.example.net [192.0.2.40])\r\n by mx.example.org with ESMTPS id k4m5n6\r\n (version=TLS1_3 cipher=TLS_AES_256_GCM_SHA384 bits=256/256)\r\n for <sam@example.org>; Fri, 18 Dec 2026 17:30:20 +0000\r\nAuthentication-Results: mx.example.org;\r\n dkim=fail header.d=example.com header.s=mail;\r\n spf=pass smtp.mailfrom=hiking-bounces@lists.example.net;\r\n dmarc=fail (p=NONE) header.from=example.com\r\nReturn-Path: <hiking-bounces@lists.example.net>\r\nList-Id: Hiking club <hiking.lists.example.net>\r\nReceived: from mail-out.example.com (mail-out.example.com [203.0.113.25])\r\n by lists.example.net with ESMTPS id c7d8e9; Fri, 18 Dec 2026 17:30:14 +0000\r\nDKIM-Signature: v=1; a=rsa-sha256; c=relaxed/relaxed; d=example.com; s=mail;\r\n h=From:To:Subject:Date:Message-ID:MIME-Version:Content-Type;\r\n bh=mGq/qJJ1aRIAcNdt58S9YCP0mSrBHyDViwkCxVboh/M=;\r\n b=GhgZym2rUgtyxZwc9LQhmTdlYp8ajR3Sk5Tzwt0T2k15YKksvbg4v6V4AU7FEeySLdbz4Q\r\n HrZV0U3SU6siI0Hx1gi40rOXe4E4aI1y7gREW89naemyejnTzOz8Us32WMZ0K3cCbnYMfC\r\n swXAaQi0XJpPiGD1nvouzSDRCSnFPbPFwFAfiJhNK6/1I4ARUC91l/BeVTjuaq5/zlU5bN\r\n XoD6gD5f3oC6mU6OQScgtZIPQfYF1I90/k+koRlEn06HGPK6fuRKRvksKgJ/+fSWSEpm+W\r\n qP139Zj6cHvjaQTR9h7W4BAS/BoeeShSY+b5lagIHjWFBNgqHP/RnBbwDOZH0Q==\r\nFrom: Robin Lee <robin@example.com>\r\nTo: Hiking club <hiking@lists.example.net>\r\nSubject: Winter meeting: 9 January\r\nDate: Fri, 18 Dec 2026 17:30:11 +0000\r\nMessage-ID: <meeting-9jan@example.com>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=utf-8\r\n\r\nThe hall is free on 9 January, so I have booked it for the winter meeting. See you all there.\r\n\r\n-- \r\nHiking club mailing list\r\nhttps://lists.example.net/hiking\r\n"
    },
    "scam": {
      "name": "Example: scam",
      "dns": {
        "TXT": {
          "as64500.asn.cymru.com": "64500 | US | example | 2014-03-02 | NORTHWIND - Northwind Outdoor, US",
          "as64501.asn.cymru.com": "64501 | US | example | 2014-03-02 | EXAMPLE-HOST - Example Hosting, US",
          "as64502.asn.cymru.com": "64502 | US | example | 2014-03-02 | EXAMPLE-VPS - Example Cheap Servers, US",
          "k7.promo-sb051.example.net": "v=spf1 ip4:198.51.100.0/24 -all",
          "10.113.0.203.origin.asn.cymru.com": "64500 | 203.0.113.0/24 | US | example | 2014-03-02",
          "26.113.0.203.origin.asn.cymru.com": "64500 | 203.0.113.0/24 | US | example | 2014-03-02",
          "80.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "90.100.51.198.origin.asn.cymru.com": "64502 | 198.51.100.0/24 | US | example | 2014-03-02",
          "10.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "25.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "26.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "200.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02",
          "61.100.51.198.origin.asn.cymru.com": "64502 | 198.51.100.0/24 | US | example | 2014-03-02",
          "14.2.0.192.origin.asn.cymru.com": "64501 | 192.0.2.0/24 | US | example | 2014-03-02"
        },
        "PTR": {
          "25.113.0.203.in-addr.arpa": "mail-out.example.com.",
          "61.100.51.198.in-addr.arpa": "k7.promo-sb051.example.net."
        },
        "A": {
          "example.com": "203.0.113.10",
          "mx1.example.com": "203.0.113.26",
          "stores.example.net": "192.0.2.80",
          "login.example.net": "198.51.100.90",
          "example.net": "192.0.2.10",
          "mx.example.org": "192.0.2.25",
          "mx.example.net": "192.0.2.26",
          "storage.googleapis.com": "192.0.2.200",
          "k7.promo-sb051.example.net": "198.51.100.61"
        },
        "CNAME": {
          "shop.example.com": "stores.example.net"
        },
        "MX": {
          "example.org": "10 mx.example.org.",
          "example.net": "10 mx.example.net."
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
      const asked = url.searchParams.get('name').toLowerCase();
      const type = url.searchParams.get('type');
      const { dns } = messages[id];
      const alias = dns.CNAME[asked];
      const name = alias || asked;
      const data = dns[type]?.[name];
      const known = domains.includes(name) || Object.values(dns).some(records => Object.hasOwn(records, name));
      return json({ Status: known ? 0 : 3, Answer: [...(alias ? [{ name: asked, type: 5, TTL: 300, data: alias + '.' }] : []),
        ...(data ? [{ name, type: types[type], TTL: 300, data: type === 'TXT' ? JSON.stringify(data) : data }] : [])] });
    }
    if (url.host === 'rdap.org' && domains.includes(url.pathname.replace('/domain/', ''))) {
      return json({ events: [{ eventAction: 'registration', eventDate: '2014-03-02T00:00:00Z' }] });
    }
    return new Response('', { status: 404 });
  }

  return { messages, respond };
}));
