# Booking emails with EmailJS: free setup (about 10 minutes)

When a customer fills in the booking form on the website, the full booking will arrive in
your Gmail inbox. The email includes **WhatsApp** and **Call** buttons, so you can reply to
the customer in one tap.

**Cost: ₹0.** The EmailJS free plan includes **200 emails a month** (one booking uses one email) and 2 templates (we use only 1).
There is no card and no auto-renewal. If you ever go past 200 in a month, the extra emails stop and nothing is charged. Customers can still book through WhatsApp.

Until this setup is done, the form still works: customers send their booking to you on WhatsApp.

---

## Step 1: Create the account
1. Open **https://www.emailjs.com** and click **Sign Up**. Choose the **Free** plan.
2. Sign up with the Gmail address that should receive bookings.
3. Confirm your email (they send you a link).

## Step 2: Connect Gmail (this gives you the Service ID)
1. In the left menu, open **Email Services** and click **Add New Service**.
2. Pick **Gmail** and click **Connect Account**, then choose your Gmail account.
3. Google will ask for permissions. **If you see a checkbox about sending email on your
   behalf, tick it.** If you skip this, sending fails later.
4. Click **Create Service**.
5. You'll see a **Service ID** that looks like `service_ab12cd3`. **Copy it and keep it.** ✅

## Step 3: Create the email template (this gives you the Template ID)
1. In the left menu, open **Email Templates** and click **Create New Template**.
2. **Subject:** paste this line:
   ```
   New booking: {{trip_type}} · {{travel_date}} · {{customer_name}}
   ```
3. **Content:** click **Edit Content** and choose the **Code editor** (the `</>` option).
   Delete everything in it, then open the file **`docs/emailjs-template.html`** from this project
   and paste its full contents (select all in the file, copy, paste). The file holds only the email, so pasting all of it is safe.
   `{{#plan}} … {{/plan}}` blocks hide a row when the customer left that field empty.
   - If you can't find a code editor, paste this plain version instead. It contains the same details in simple text:
     ```
     New booking request from the website 🚗

     {{summary}}

     WhatsApp the customer: {{customer_whatsapp}}
     Call the customer: {{customer_phone}}
     ```
4. On the right side, fill in:
   - **To Email:** your Gmail address
   - **From Name:** `Website bookings`
   - **Reply To:** `{{reply_to}}` (when the customer gave an email, clicking "Reply" in Gmail emails them; if they didn't, the reply goes to your own inbox)
   - **From Email:** keep **Use Default Email Address** ticked
5. Click **Save**.
6. Open the template's **Settings** tab and copy the **Template ID**, which looks like `template_xy98zt7`. ✅

## Step 4: Get your Public Key
1. Click **Account** (left menu or top right) and open **General**.
2. Copy the **Public Key**, a mix of letters and numbers like `Ab1Cd2Ef3Gh4Ij5Kl`. ✅

This key is meant to be public. It becomes part of the website's code, so it's safe to share.

## Step 5: Put the 3 values into the website
**Easiest:** send the 3 values to Claude and they'll be added and tested for you.

**Or do it yourself:**
1. In the project folder, copy the file `.env.example` and name the copy **`.env.local`**.
2. Fill it in:
   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_ab12cd3
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xy98zt7
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=Ab1Cd2Ef3Gh4Ij5Kl
   ```
3. Restart the site (`npm run dev`), open the **Contact** page and send a test booking.
   The email should arrive in Gmail within a minute. Check **Spam** the first time and mark it
   **"Not spam"**.
4. Build again before uploading: `npm run build`. The keys are saved into the files in `out/`.

---

## If something goes wrong
| What you see | Fix |
|---|---|
| The form says "couldn't send" | Check that the 3 values in `.env.local` are exact (no spaces or quotes), then restart `npm run dev`. |
| EmailJS shows an "insufficient authentication scopes" error | In **Email Services**, open Gmail, **Disconnect** and connect again. This time tick the "send email on your behalf" box. |
| The email lands in Spam | Mark it **Not spam** once. Gmail learns. |
| No email arrives, but EmailJS → **Email History** shows it was sent | Check the **To Email** field in the template. |
| You reached 200 emails this month | Nothing is charged. Emails pause until next month, and customers can still book on WhatsApp. |

## Built-in spam protection (free)
- A hidden trap field catches bots.
- The same visitor can send only one booking every 10 seconds.
- Optional later: Google reCAPTCHA (also free) if fake bookings ever start arriving.
- Note: the EmailJS setting that allows only your own domain is a paid feature. You don't need it.
