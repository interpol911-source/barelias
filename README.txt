BarElias BY the Arabian Knight - Complete site with registration

Windows design preview: extract ZIP and double-click BarElias/public/index.html.
Registration and live chat require the Node.js server, not the offline preview.

Run: open Command Prompt in the BarElias folder, enter npm install, then npm start.
Visit http://localhost:3000 and register a username and password, or log in.

Render: upload the contents of BarElias to GitHub. Build npm install; Start npm start.

INCLUDED: full-width banner from supplied screenshot; working top Moderation, Settings, Help, Leave controls; scrolling rules; compact chat; six rooms; People Online beside Rooms; public/password rooms; username registration and login; server-side password hashing; orange Hold to Talk; speaking waves; WebRTC voice signaling; collapsible camera panel fixed at right on desktop/tablet; local camera selection and preview.

LIMITATIONS: Registration stores accounts in users.json on the server. Render's ephemeral filesystem can erase this file on redeploy or restart, so a persistent database is needed for production. No password reset, rate limiting, email verification or durable session. Rooms and room passwords are in memory only. Voice calling is not live-tested and may need TURN. Camera preview is local, not remote broadcasting. No offline calling. Moderator role is temporary and not authenticated by role.

ONE-SCREEN UPDATE
On desktop screens 751px wide or larger and at least 550px high, the lobby fits the browser viewport without scrolling the entire page. Chat, room lists, people list and camera content scroll internally as needed. On small phones and short windows, page scrolling is preserved to avoid cutting off controls. Browser zoom and browser toolbars affect the available height.

HEADER CLEANUP: The banner has been replaced with a new Arabian Knight image without old decorative buttons. Only the interactive Moderation, Settings, Help and Leave controls remain. Visual in this file was generated with Microsoft Copilot.

HEADER UPDATE: The top logo is now a smaller centered crop from your reference screenshot, with no old navigation buttons in the image. Other layout, buttons and features are unchanged.
