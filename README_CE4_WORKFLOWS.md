# TailBridge CE4 workflow updates

## What was added

1. **Adoption application:** Adopt cards now open `/apply/:petId`. The form collects applicant name, Gmail address, 10-digit phone, city, home type, pet-care experience and reason for adoption.
2. **My Applications:** Open `/applications`. It displays applications and a four-stage tracker: Submitted, Under Review, Approved, Completed.
3. **Admin status control:** Log in with the demo admin credentials below and open `/admin`. In Adoption Applications, change the Update Status dropdown. The status and history update in the same browser's My Applications page.
4. **Contact-to-Stories:** Contact Us includes a checkbox to submit the message as a public story. These submissions are Pending until the admin approves them in `/admin` > Story Submissions. Only Approved stories appear on `/stories`.
5. **Registration/login validation:** Registration requires a Gmail address ending in `@gmail.com`, a 10-digit phone number and a password of at least six characters containing a letter, a number and a special character. Login checks the locally registered account.

## Demo admin login

- Email: `admin@tailbridge.org`
- Password: `Admin@123`

## Demo sequence

1. Register a normal user with a Gmail address and a password meeting the rules.
2. Log in as that user.
3. Open Adopt, choose a pet and submit the I'm Interested application.
4. Open My Applications and show the Submitted stage.
5. Log out is not currently required for the classroom demo; open Login and use the demo admin credentials.
6. Open Admin Dashboard > Adoption Applications and change the application to Under Review, then Approved, then Completed.
7. Return to My Applications in the same browser and show the highlighted progress stages.
8. Open Contact Us, select the story-sharing checkbox, submit a title and story.
9. In Admin Dashboard > Story Submissions, change Pending to Approved.
10. Open Stories and show the newly published story.

## Important demo limitation

This project uses browser LocalStorage for demonstration, not a backend/database. The admin and user views must be tested in the same browser profile. Registration credentials are stored locally for this classroom prototype and are **not suitable for a real production website**. A production app needs a secure backend, password hashing, server-side authentication and database access controls.

## Install and run

```bash
npm install
npm run dev
```

Then run checks:

```bash
npm run lint
npm test
npm run build
```
