BarElias BY the Arabian Knight - Complete site with registration

Windows design preview: extract ZIP and double-click BarElias/public/index.html.
Registration and live chat require the Node.js server, not the offline preview.

Run: open Command Prompt in the BarElias folder, enter npm install, then npm start.
Visit http://localhost:3000 and register a username and password, or log in.

Render: upload the contents of BarElias to GitHub. Build npm install; Start npm start.

INCLUDED: full-width banner from supplied screenshot; working top Moderation, Settings, Help, Leave controls; scrolling rules; compact chat; six rooms; People Online beside Rooms; public/password rooms; username registration and login; server-side password hashing; orange Hold to Talk; speaking waves; WebRTC voice signaling; collapsible camera panel fixed at right on desktop/tablet; camera selection and live video within a room.

LIMITATIONS: Registration stores accounts in users.json on the server. Render's ephemeral filesystem can erase this file on redeploy or restart, so a persistent database is needed for production. No password reset, rate limiting, email verification or durable session. Rooms and room passwords are in memory only. Voice calling is not live-tested and may need TURN. Cameras are shared with members of the same room. No offline calling. Moderator role is temporary and not authenticated by role.

ONE-SCREEN UPDATE
On desktop screens 751px wide or larger and at least 550px high, the lobby fits the browser viewport without scrolling the entire page. Chat, room lists, people list and camera content scroll internally as needed. On small phones and short windows, page scrolling is preserved to avoid cutting off controls. Browser zoom and browser toolbars affect the available height.

HEADER CLEANUP: The banner has been replaced with a new Arabian Knight image without old decorative buttons. Only the interactive Moderation, Settings, Help and Leave controls remain. Visual in this file was generated with Microsoft Copilot.

OWNER AND MODERATORS: set OWNER_USERNAME and OWNER_PASSWORD (8+ characters) as environment variables on Render, then log in with them. Use the Moderation button to appoint registered users. Appointments are lost when users.json is erased.
