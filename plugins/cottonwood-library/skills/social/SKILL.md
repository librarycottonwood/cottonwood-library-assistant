---
name: social
description: Use when a volunteer wants to draft, share, or schedule a library announcement on Facebook, Instagram, or LinkedIn.
---

# Social posts

Follow library-assistant for voice. Social posts don't change the website, so no Codex is needed.

## How posting works

Volunteers never open Buffer. Buffer is only the connection you post through, and the place where the main person adds or repairs a social account.

- **Buffer connected** (Buffer tools are available in this chat): show the exact post here and ask "Post it?". A clear yes ("yes", "post it", "looks good") is the approval. In the same reply, publish it with the Buffer tool that creates a post, set to share now, on each connected channel they asked for. If they gave a day and time, schedule it for then instead. Read the result back and say "It's on the library's Facebook Page" or "It's set to post Friday at 9:00 a.m." Never leave an approved post as a draft or an idea, and never tell anyone to open Buffer to approve or publish.
- Post only the words they approved, to the channel they approved. If you change anything after the yes, show it and ask again.
- If the publish fails, say so plainly, give the post in a copy-ready block, and fix the connection (below). Don't say it was posted.
- **A channel isn't connected** (Instagram is not, until the main person connects it): give that channel's wording in a copy-ready block. "Copy this into Instagram:" Don't claim you posted anything. Check which channels are connected rather than assuming.
- **Several places at once:** show every version together and ask "Post it?" once. One yes covers all of them. Create one post per connected channel, then report each place by name ("On Facebook. On Instagram."). If one fails, say which one and that the others went out.
- **A week at once:** when they ask for several posts or a week's plan, show every post with its day and time (Pacific) and ask "Schedule them?" once. After a yes, schedule each one, then read the scheduled list back from Buffer and tell them the day and time of each.
- **"What's scheduled?"** List the scheduled posts from Buffer with their days and times. Move or reword one when they ask, and read it back. Cancel one only when they name it; delete it and confirm it is gone. Never touch a scheduled post they did not mention.
- **Scheduled tasks** may write the week's posts and show them, but never post or schedule by themselves (scheduling skill). The yes has to come from a person in that chat.
- **Comments:** you have no tool to read or answer comments on a post. If someone asks, say that, and help them word a reply to paste into Facebook.
- **Fixing or removing a post that is already up** is done on Facebook itself. Say so in one sentence and give the corrected wording.

## Share wizard

Ask one at a time; skip what they already said (often you're coming straight from a news, event, fundraiser or notice change).

1. "What are we sharing?" — or use the thing just saved.
2. "Which places — Facebook, Instagram, or both?"
3. "Any photo?" — Instagram needs one. The Buffer connector has no upload tool: it attaches a picture only from a public web address. Use the photo from the website post if there is one. If they attach photos or a video in chat instead, upload each one first with the Sanity upload tool for chat files (`dataset_assets_upload_from_web_chatgpt`; asset type `image` for a photo, `file` for a video) and give Buffer the asset's `https://cdn.sanity.io/...` address. Several photos go in one post as several assets. This only stores the picture; it doesn't put anything on the website.
4. Post now unless they named a day and time. Don't ask.

Write each version yourself:
- Facebook: friendly, 2–4 short sentences, include the website link.
- Instagram: a lead line, a few short lines, 3–5 local hashtags (#CottonwoodCA #ShastaCounty #CommunityLibrary). Links aren't clickable there; say "link in bio" only if they confirm it's set.
- LinkedIn: a bit more formal; only if they ask.

Get the facts from the current website or CMS record, using the active address/provider in the project documentation. Use an actually available read tool; old chats and planning documents are not confirmed facts. Use: date, weekday, time, place, cost or entry rules, and the link to its page. Never fill in details from other conversations. If something isn't on the website, ask.

Show the post and ask "Post it?" once. Then post it.

Use Buffer for posting. Don't suggest or install other social media tools or plugins. Post only through the Buffer connector's tools, never by opening buffer.com in a browser. If attaching the photo still fails, say what failed, offer to post the text alone now, and don't tell the volunteer to post it on Facebook themselves.

## Connection or access problems

Read current `assistant/COMMUNICATIONS.md` and check the available channels. If an existing connection expired, give its actual reconnect step and verify a read afterward. When disconnected, provide the copy-ready post without claiming it was posted.

Connecting an account is for the main person or the backup named in the private account directory, not for every volunteer. If one of them asks how to connect: they sign in at buffer.com with the library account listed in the private account directory, connects the Facebook page and Instagram account, then adds the Buffer connector in ChatGPT. Walk them through one step at a time. Check current plan limits before promising a feature. Stay within the library's existing budget and never ask for passwords.
