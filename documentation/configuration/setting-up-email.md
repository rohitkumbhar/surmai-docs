---
title: Mail server
description: Let Surmai send invitations, verification emails and password resets
---

# Mail server

Surmai works without a mail server. With one, it can send:

- invitations to the site and to trips
- links to verify an email address
- links to reset a forgotten password

Turn on **SMTP Settings** under **Site Settings → Sign-in & email**.

| Setting | What to enter |
|---|---|
| **Sender Name** and **Sender Address** | Who the emails come from |
| **Application URL** | The address of your site, such as `https://surmai.example.com`. Links in emails start with it. |
| **Host** and **Port** | Your mail server. The port is often 587. |
| **Username** and **Password** | The account to send with |
| **Auth Method** | How your mail server wants to be signed in to |
| **TLS Encryption** | On, unless your server can't |
| **Local Server Name** | The domain name of your Surmai server. Only needed when the mail server refuses `localhost`, as Gmail's relay does. |

Save, then choose **Send test email**. If it does not arrive, look in the spam folder first and then in the
[logs](/documentation/configuration/using-pocketbase-admin-portal#logs).
