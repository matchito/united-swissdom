# United Swissdom — Edition 001

Upload the contents of this folder (not the outer folder) to a GitHub repository. In Settings → Pages, choose Deploy from a branch, main, / (root). Open the published HTTPS URL and test it before writing it to your NFC tag.

## Configuration
Edit config.js. Demo PIN: 1234. Demo voucher has no value. **All static files are public to visitors. Do not put a valuable voucher or a secret PIN here if secrecy matters.** This is a playful gate, not secure authentication. A real one-time voucher must be obtained separately; its availability has not been verified. GitHub Pages alone cannot provide secure reward release.

Optional notifications: create a Formspree form, verify your email, and paste its public form endpoint into notificationEndpoint. Test delivery and check quotas/spam controls. Events are best-effort, can be spoofed or duplicated, and are not proof of redemption. No uploaded PDF is sent to the service. With the endpoint blank, no notifications are sent.

PDFs are genuine AcroForm files. Download, fill in a PDF reader, save a copy and upload. The website reads PDF text and form annotations via PDF.js loaded from jsDelivr; an internet connection and CDN availability are required. Image-only scans and handwritten answers are not supported. A38 accepts any occurrence of click, B69 any occurrence of gpcr (case-insensitive). The final form requires the BE-01 identifier but accepts either choice. Progress is saved in the same browser; clear site storage to restart. PIN is requested again after reload.

Test: wrong PIN; correct PIN; wrong A38; correct A38; wrong B69; correct B69; final PDF; voucher; closing message. Test on the recipient's Android device. This package has not been deployed or browser end-to-end tested.

Download filenames: A38 = `youshouldnotdownloadunknownthings.pdf`; B69 = `youreallydiditagaincurva.pdf`.

## ntfy notifications
Configured for https://ntfy.sh/swissdomapplication. Subscribe in the ntfy app. Notifications are anonymous progress events only. The public topic is guessable and messages can be spoofed. Change notificationEndpoint in config.js to a random topic if desired. Test by entering the correct PIN on the deployed site.
