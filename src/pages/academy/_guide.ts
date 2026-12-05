// Shared content for the academy and printable handbook.
export const reviewed = "December 4, 2026";
export const academyUrl = "https://www.cottonwoodcommunitylibrary.com/academy/";
export interface Part {
  id?: string;
  icon?: string;
  screenshots?: { framing?: 'full'; beforeStep?: number; afterParagraph?: number; key: string; alt: string; caption?: string; view: 'navigation' | 'message' | 'modes' | 'attachment' | 'helper' | 'website-request' | 'newsletter' | 'buffer-queue' | 'buffer-editor' | 'buffer-timing' | 'buffer-channels' | 'buffer-connect' | 'tour-sidebar' | 'tour-scheduled' | 'tour-library' | 'tour-plugins' | 'tour-explore' | 'tour-account' | 'givebutter-email' | 'givebutter-templates' | 'givebutter-subscribers' | 'givebutter-donation' }[];
  title: string;
  text: string[];
  items?: { label: string; text: string }[];
  steps?: string[];
  prompt?: string;
  links?: { label: string; href: string }[];
}
export interface Lesson { slug: string; title: string; summary: string; parts: Part[]; }
export const academyGroups = [
  {
    "id": "start",
    "title": "Start here",
    "slugs": [
      "start-here",
      "chatgpt-tour",
      "files-and-links",
      "library-assistant"
    ]
  },
  {
    "id": "tasks",
    "title": "Library tasks",
    "slugs": [
      "preview-and-save",
      "everyday-jobs",
      "facebook-posts",
      "when-something-goes-wrong",
      "practice-with-a-buddy",
      "accounts-and-tools"
    ]
  },
  {
    "id": "reference",
    "title": "Behind the scenes",
    "slugs": [
      "website-systems",
      "automatic-repairs"
    ]
  }
];
export const serviceGroups = [
  {
    "id": "daily",
    "title": "Websites for library tasks"
  },
  {
    "id": "technical",
    "title": "Website and reporting systems"
  }
];
export const services = [
  {
    "id": "chatgpt",
    "group": "daily",
    "name": "ChatGPT",
    "purpose": "Ask for website updates, write announcements and get help with library tasks.",
    "href": "https://chatgpt.com/",
    "label": "Open ChatGPT"
  },
  {
    "id": "codex",
    "group": "technical",
    "name": "Codex",
    "purpose": "Changes the website’s design and how its features work. ChatGPT sends this work to Codex for you, so you never need to open it.",
    "href": "https://chatgpt.com/codex/cloud",
    "label": "Open Codex"
  },
  {
    "id": "sanity",
    "group": "technical",
    "name": "Sanity",
    "purpose": "Keeps the events, hours, news, photos and newsletters that appear on the website.",
    "href": "https://cottonwood-community-library.sanity.studio/",
    "label": "Open Sanity"
  },
  {
    "id": "github",
    "group": "technical",
    "name": "GitHub",
    "purpose": "Keeps the website files and a record of changes. It also prepares the preview you check before saving.",
    "href": "https://github.com/librarycottonwood/cottonwood-library-assistant",
    "label": "Open GitHub"
  },
  {
    "id": "cloudflare",
    "group": "technical",
    "name": "Cloudflare",
    "purpose": "Hosts the library website and protects the newsletter signup form from spam.",
    "href": "https://dash.cloudflare.com/",
    "label": "Open Cloudflare"
  },
  {
    "id": "squarespace",
    "group": "technical",
    "name": "Squarespace",
    "purpose": "Manages the library’s web address, cottonwoodcommunitylibrary.com, and its renewal.",
    "href": "https://account.squarespace.com/",
    "label": "Open Squarespace"
  },
  {
    "id": "analytics",
    "group": "technical",
    "name": "Google Analytics",
    "purpose": "Shows how many people visit the website and which pages they read.",
    "href": "https://analytics.google.com/",
    "label": "Open Google Analytics"
  },
  {
    "id": "google-cloud",
    "group": "technical",
    "name": "Google Cloud",
    "purpose": "Connects Google Analytics reports to ChatGPT.",
    "href": "https://console.cloud.google.com/",
    "label": "Open Google Cloud"
  },
  {
    "id": "givebutter",
    "group": "daily",
    "name": "Givebutter",
    "purpose": "Keeps donations, fundraisers and the newsletter mailing list. Its Engage section sends emails.",
    "href": "https://dashboard.givebutter.com/",
    "label": "Open Givebutter"
  },
  {
    "id": "buffer",
    "group": "daily",
    "name": "Buffer",
    "purpose": "Connects ChatGPT to the library’s social media. Open it only to add a social account or repair its connection.",
    "href": "https://publish.buffer.com/",
    "label": "Open Buffer"
  }
];
export const lessons: Lesson[] = [
  {
    "slug": "start-here",
    "title": "Your first chat",
    "summary": "Send your first message, read the reply and ask for changes.",
    "parts": [
      {
        "id": "what-is-chatgpt",
        "title": "What can ChatGPT help with?",
        "text": [
          "ChatGPT can draft a message, explain something or help with a library task. Type what you need in the message box.",
          "A conversation is called a chat. Your messages and ChatGPT’s replies stay together, so you can ask follow-up questions."
        ]
      },
      {
        "id": "first-message",
        "title": "Send your first message",
        "text": [],
        "steps": [
          "Open chatgpt.com in your browser. Sign in to the library’s account if asked.",
          "Choose New chat. Click in the message box and type what you need.",
          "Click the green Send arrow beside the message box. Wait for the reply to appear.",
          "Read the reply. If ChatGPT asks a question, type your answer in the same box and send it."
        ],
        "prompt": "Help me write a short thank-you note for a library volunteer. Ask me one question at a time.",
        "screenshots": [
          {
            "key": "academyChatgptWindow",
            "alt": "Full ChatGPT browser window. ChatGPT’s upper-left sidebar, with the New chat button below the search and sidebar icons.",
            "view": "navigation",
            "beforeStep": 2
          },
          {
            "key": "academyChatgptWindow",
            "alt": "Full ChatGPT browser window. A message typed in ChatGPT. The Send button is the green circle with an upward arrow at the bottom right of the message box.",
            "view": "message",
            "beforeStep": 3
          }
        ],
        "links": [
          {
            "label": "Find your way around ChatGPT",
            "href": "/academy/chatgpt-tour/"
          }
        ]
      },
      {
        "id": "follow-up",
        "title": "Ask for a better answer",
        "text": [
          "You can say “Make it shorter,” “That date is wrong,” or “Explain that word.” Reply in the same chat so ChatGPT can see what you mean.",
          "ChatGPT can make mistakes. Compare names, dates, times and library details with the information you supplied before sharing the result."
        ],
        "prompt": "Please explain that in plain language. Give me just the next step, then wait for me."
      }
    ]
  },
  {
    "slug": "chatgpt-tour",
    "title": "Find your way around",
    "summary": "What the tabs, menus and buttons in ChatGPT are for.",
    "parts": [
      {
        "id": "sidebar",
        "title": "New chat, Search and Recents",
        "text": [],
        "items": [
          {
            "label": "New chat",
            "text": "Start a separate conversation for a new question or job."
          },
          {
            "label": "Search",
            "text": "The magnifying glass near the ChatGPT name finds earlier conversations. Search for a word you remember, such as “newsletter.”"
          },
          {
            "label": "Recents",
            "text": "Open this list to return to a recent conversation. Continue there when you want to finish the same job."
          },
          {
            "label": "Show or hide the sidebar",
            "text": "The small panel button beside Search opens or closes this menu. On a narrow screen, open the sidebar to see these choices."
          }
        ],
        "screenshots": [
          {
            "key": "academyChatgptAccountMenu",
            "view": "tour-sidebar",
            "alt": "ChatGPT’s full browser window, focused on the left sidebar with New chat, Search, Scheduled, Library, Plugins, Explore, Projects and Recents."
          }
        ]
      },
      {
        "id": "open-in-chatgpt",
        "title": "Open in ChatGPT buttons",
        "text": [
          "The Open in ChatGPT buttons in this academy open a new browser tab with the example message ready for you. Read it, change any details, then send it. Replace words in square brackets, such as [date], with your own details.",
          "Sign in to the library’s ChatGPT account first. If you are signed out, or signed in to your own account, ChatGPT still opens, but the Cottonwood Library tools are missing, so website updates, social posts and reports will not work."
        ]
      },
      {
        "id": "chatgpt-or-codex",
        "title": "ChatGPT or Codex?",
        "text": [
          "The ChatGPT name at the top left opens a choice between ChatGPT and Codex. Always start in ChatGPT. You never need to open Codex.",
          "Codex is the part of ChatGPT that changes the website’s code: its layout, design and how its features work. When a request needs that, ChatGPT sends the work to Codex and brings you the preview."
        ],
        "items": [
          {
            "label": "ChatGPT does it in the chat",
            "text": "Add an event, post a closure notice, put up the newsletter, write a Facebook post or check donation totals."
          },
          {
            "label": "ChatGPT sends it to Codex",
            "text": "Move a section on the home page, add a new page or change how a button works. You still ask in ChatGPT, check the preview and say “Yes, save it.”"
          },
          {
            "label": "Codex works on its own",
            "text": "Automatic repairs use Codex when a website check finds a problem. The weekly report tells you what it fixed."
          }
        ]
      },
      {
        "id": "scheduled",
        "title": "Scheduled: tasks for later",
        "text": [
          "Scheduled is where you find reminders and jobs you have asked ChatGPT to repeat. Open a task to see its instructions, timing and recent results."
        ],
        "items": [
          {
            "label": "Schedule a task",
            "text": "Describe the job and when it should happen. For example, ask for a reminder before a meeting."
          },
          {
            "label": "Existing tasks",
            "text": "Review a task before changing its schedule. The date of its next run tells you when it is due, not whether its last run succeeded."
          }
        ],
        "screenshots": [
          {
            "key": "academyChatgptScheduled",
            "view": "tour-scheduled",
            "framing": "full",
            "alt": "ChatGPT Scheduled page with its task entry box and an existing weekly task showing the next run."
          }
        ]
      },
      {
        "id": "library",
        "title": "Library: files and things you create",
        "text": [
          "This is ChatGPT’s Library, where you find saved material from your work. It is separate from the Cottonwood library website."
        ],
        "items": [
          {
            "label": "All",
            "text": "Browse the items in your ChatGPT Library."
          },
          {
            "label": "Images",
            "text": "Find pictures made in ChatGPT. The screenshot shows this tab before any images have been created."
          },
          {
            "label": "Folders",
            "text": "Keep related items together."
          },
          {
            "label": "Favorites",
            "text": "Find items you have marked as favorites."
          },
          {
            "label": "Suggested",
            "text": "See items ChatGPT suggests from your Library."
          },
          {
            "label": "Search library",
            "text": "Find an item by name using the search box at the top."
          }
        ],
        "screenshots": [
          {
            "key": "academyChatgptLibrary",
            "view": "tour-library",
            "framing": "full",
            "alt": "ChatGPT Library with Suggested, Favorites, Folders, Images and All tabs. Images is selected."
          }
        ]
      },
      {
        "id": "plugins",
        "title": "Plugins and Skills: connected tools",
        "text": [
          "Plugins let ChatGPT work with other services. For example, the library’s Buffer connection lets it post to Facebook, and its website tools help it make website updates."
        ],
        "items": [
          {
            "label": "Installed",
            "text": "See the plugins already added to this account. Open one to learn what it does or check its connection."
          },
          {
            "label": "Public and Personal",
            "text": "Browse available plugins or your own plugins. These are directory tabs; a listing does not mean a plugin is connected."
          },
          {
            "label": "Skills",
            "text": "The Skills tab contains instructions that teach ChatGPT how to do particular jobs. ChatGPT uses these to follow the library’s procedures."
          }
        ],
        "screenshots": [
          {
            "key": "academyChatgptPlugins",
            "view": "tour-plugins",
            "framing": "full",
            "alt": "ChatGPT Plugins page with Plugins and Skills tabs, the Installed row, and Public and Personal directory tabs."
          }
        ],
        "links": [
          {
            "label": "ChatGPT for library work",
            "href": "/academy/library-assistant/"
          }
        ]
      },
      {
        "id": "projects",
        "title": "Projects: keep one ongoing job together",
        "text": [
          "A project groups related conversations, files and instructions. You could keep several months of newsletter planning in one project, while starting a separate chat for each issue.",
          "Open Projects in the sidebar and choose a project to return to it. Its Chats area holds conversations; Sources holds the reference material. A quick, one-time question can stay in an ordinary chat."
        ]
      },
      {
        "id": "explore",
        "title": "Explore: other things ChatGPT can do",
        "text": [],
        "items": [
          {
            "label": "Images",
            "text": "Create pictures with ChatGPT."
          },
          {
            "label": "GPTs",
            "text": "Custom versions of ChatGPT. OpenAI is moving these to plugins and retiring custom GPTs. You can skip this section for library work."
          },
          {
            "label": "Sites",
            "text": "Build a separate website with ChatGPT. To update Cottonwood’s existing website, use the Website updates lesson instead."
          },
          {
            "label": "Health, Finances and Maps",
            "text": "Open ChatGPT’s areas for those subjects. They are separate from the library’s connected tools."
          }
        ],
        "screenshots": [
          {
            "key": "academyChatgptExplore",
            "view": "tour-explore",
            "alt": "ChatGPT sidebar with Explore open, showing Health, Finances, Maps, Images, GPTs and Sites."
          }
        ]
      },
      {
        "id": "account-menu",
        "title": "Your account and settings",
        "text": [
          "Click the account name at the bottom left to open this menu."
        ],
        "items": [
          {
            "label": "Personalization",
            "text": "Choose preferences for how ChatGPT responds."
          },
          {
            "label": "Profile",
            "text": "Manage the profile associated with the account."
          },
          {
            "label": "Settings",
            "text": "Find account and app settings."
          },
          {
            "label": "Help",
            "text": "Open ChatGPT’s help resources."
          },
          {
            "label": "Log out",
            "text": "Sign out of the current account."
          }
        ],
        "screenshots": [
          {
            "key": "academyChatgptAccountMenu",
            "view": "tour-account",
            "alt": "ChatGPT account menu at the bottom left, showing Personalization, Profile, Settings, Help and Log out."
          }
        ]
      }
    ]
  },
  {
    "slug": "files-and-links",
    "title": "Photos, files and links",
    "summary": "Give ChatGPT a flyer, document or page to work with.",
    "parts": [
      {
        "id": "attach-file",
        "title": "Add a photo, flyer or newsletter",
        "text": [],
        "steps": [
          "Click the + button beside the message box, then choose Add photos & files.",
          "Choose the photo or document from your computer. Wait for it to appear beside your message.",
          "Type what you want ChatGPT to do with it, then send the message."
        ],
        "prompt": "Read this flyer and list the event name, date, time and place.",
        "screenshots": [
          {
            "key": "academyChatgptMenu",
            "alt": "Full ChatGPT browser window. The plus button has opened a menu. Add photos & files is the first option, marked with a paperclip.",
            "view": "attachment",
            "beforeStep": 1
          }
        ]
      },
      {
        "id": "copy-link",
        "title": "Share a website link",
        "text": [],
        "steps": [
          "Open the page you want help with.",
          "Click its address at the top of your browser. Copy the whole address.",
          "Return to ChatGPT, paste the address into your message and say what you want changed."
        ]
      },
      {
        "id": "upload-limits",
        "title": "How much can I attach?",
        "text": [
          "The library’s ChatGPT Plus plan accepts photos, PDFs, Word documents, spreadsheets and slides. Everyday library files are well within its limits."
        ],
        "items": [
          {
            "label": "Photos",
            "text": "Up to 20 MB each. A phone photo is usually 2 to 5 MB."
          },
          {
            "label": "Documents and PDFs",
            "text": "Up to 512 MB each. Spreadsheets up to about 50 MB."
          },
          {
            "label": "How many",
            "text": "Up to 80 files every 3 hours. Everyone shares the library’s account, so this count is shared too. ChatGPT may lower it at busy times."
          },
          {
            "label": "If an upload is refused",
            "text": "Check that you are signed in to the library’s account. If ChatGPT gives a time to try again, wait until then, or send fewer photos at once."
          }
        ]
      }
    ]
  },
  {
    "slug": "library-assistant",
    "title": "ChatGPT for library work",
    "summary": "Use ChatGPT for website updates, newsletters and reports.",
    "parts": [
      {
        "id": "library-account",
        "title": "Use the library’s ChatGPT account",
        "text": [
          "ChatGPT is the library’s assistant. Use the library’s account for website updates and reports."
        ],
        "links": [
          {
            "label": "Get technical help",
            "href": "/academy/accounts-and-tools/#sign-in-help"
          }
        ]
      },
      {
        "id": "skills-connections",
        "title": "Ask for library work",
        "text": [
          "Ask it to add an event, post a closure notice or check last month’s donations. It will ask for any details it needs."
        ],
        "screenshots": [
          {
            "key": "academyChatgptMenu",
            "alt": "Full ChatGPT browser window. The Cottonwood tree icon beside Cottonwood Library in ChatGPT’s add menu.",
            "caption": "Cottonwood Library appears in the + menu.",
            "view": "helper"
          }
        ]
      },
      {
        "id": "website-help",
        "title": "Updating the website",
        "text": [
          "Describe the change and check the draft. Open the preview to see how it will look on the website, then say “Yes, save it” when it is ready."
        ],
        "links": [
          {
            "label": "Follow the website update steps",
            "href": "/academy/preview-and-save/"
          }
        ]
      },
      {
        "id": "other-services",
        "title": "Email, social posts and reports",
        "text": [
          "Ask ChatGPT to write a newsletter email, then send it from Givebutter’s Engage section.",
          "For Facebook, ask ChatGPT to write the post. When you say yes, it posts to the library’s Page. You can also schedule a week of posts at once.",
          "For donation totals or website visits, ask for a report and give the dates."
        ],
        "links": [
          {
            "label": "Newsletters and donations",
            "href": "/academy/everyday-jobs/"
          },
          {
            "label": "Social posts",
            "href": "/academy/facebook-posts/"
          }
        ]
      }
    ]
  },
  {
    "slug": "preview-and-save",
    "title": "Update the website",
    "summary": "Add an event, correct a page or upload the newsletter.",
    "parts": [
      {
        "id": "add-event",
        "screenshots": [
          {
            "key": "academyWebsiteRequest",
            "view": "website-request",
            "alt": "ChatGPT with an unsent request to add an event in the message box and the green Send arrow beside it."
          }
        ],
        "title": "Add an event",
        "text": [
          "Open a new chat and describe the event. You can attach a flyer."
        ],
        "prompt": "Add an event to the library website. Ask me for the details you need.",
        "steps": [
          "Give the name, date, start and end times, place and cost. Add a photo if you have one.",
          "Read the draft and ask for any changes.",
          "Open the preview to see how it will look on the website.",
          "When ChatGPT asks “Ready to save?”, say “Yes, save it.” Then open the finished page."
        ]
      },
      {
        "id": "correct-page",
        "title": "Fix something on a page",
        "text": [
          "Copy the page’s link into ChatGPT. Say what needs changing.",
          "For new opening hours, give the days and times. For a one-day closure, ask for a closure notice."
        ],
        "prompt": "Change [old wording] to [new wording] on this page: [page link]."
      },
      {
        "id": "newsletter-pdf",
        "screenshots": [
          {
            "key": "academyNewsletter",
            "view": "newsletter",
            "alt": "The library newsletter page with Fall and Summer 2026 issues. Each issue has a title, description, Download PDF link and accessible Word version.",
            "beforeStep": 2
          }
        ],
        "title": "Add the newsletter",
        "text": [
          "Open a new chat and attach the newsletter PDF."
        ],
        "prompt": "Add this as the latest newsletter on the website. Keep the older issues too.",
        "steps": [
          "Check the title and description.",
          "Open the preview. Choose Download PDF under the newsletter to check that the right file opens.",
          "Ask ChatGPT to save it. Keep the page link for your newsletter email."
        ]
      },
      {
        "title": "What is a preview?",
        "text": [
          "A preview shows your changes before they go live. Open it and check that everything looks right.",
          "If ChatGPT says the save includes someone else’s changes, check those too before saying yes."
        ],
        "id": "check-preview"
      }
    ]
  },
  {
    "slug": "everyday-jobs",
    "title": "Newsletters and donations",
    "summary": "Send the newsletter, find subscribers and work with donation records.",
    "parts": [
      {
        "id": "send-newsletter",
        "title": "Email the newsletter",
        "text": [
          "Putting the newsletter on the website and emailing it are two separate jobs. Add it to the website first, then ask ChatGPT to write the email.",
          "You send the email in Engage, the email section of Givebutter. Use a computer for these steps."
        ],
        "prompt": "Write a short email introducing this newsletter: [newsletter link]. Include a subject line and a link to read the issue.",
        "steps": [
          "Open Givebutter and choose Engage, then Emails.",
          "Click New email.",
          "Choose a template, such as Plain Text or Monthly Newsletter.",
          "Paste in the message and newsletter link. Add the subject line.",
          "Click Next to choose recipients. Under Tags, choose Library Newsletter.",
          "Check the message and the selected recipients. Choose Send now, then confirm Send. To send another day, choose Schedule."
        ],
        "links": [
          {
            "label": "Open Givebutter",
            "href": "https://dashboard.givebutter.com/"
          },
          {
            "label": "Givebutter’s email instructions",
            "href": "https://help.givebutter.com/en/articles/6523588-how-to-create-an-outbound-email"
          }
        ],
        "screenshots": [
          {
            "key": "academyGivebutterEmail",
            "view": "givebutter-email",
            "alt": "Givebutter Engage with Emails selected, New email at the upper right, and Sent, Outbox and Drafts below.",
            "beforeStep": 1,
            "framing": "full"
          },
          {
            "key": "academyGivebutterTemplates",
            "view": "givebutter-templates",
            "alt": "Givebutter’s template picker with Plain Text, Monthly Newsletter and other email layouts.",
            "beforeStep": 3,
            "framing": "full"
          }
        ]
      },
      {
        "id": "subscribers",
        "title": "Find newsletter subscribers",
        "text": [
          "Website newsletter signups appear in Givebutter under the Library Newsletter tag."
        ],
        "steps": [
          "Open Givebutter and choose Contacts.",
          "Click Tag above the contact list. Select Library Newsletter, then close the filter menu to see matching contacts.",
          "To find one subscriber, enter their email address in the Search box. Clear the search to see the whole newsletter list again."
        ],
        "screenshots": [
          {
            "key": "academyGivebutterSubscribers",
            "view": "givebutter-subscribers",
            "alt": "Givebutter Contacts with the Tag menu open and Library Newsletter selected. The search contains a fictional address, so no private contact details appear.",
            "beforeStep": 2,
            "caption": "This example search hides contact details. Clear Search to see your subscribers."
          }
        ]
      },
      {
        "id": "cash-check",
        "title": "Record a cash or check donation",
        "text": [
          "Record cash or a check the library has received in Givebutter."
        ],
        "steps": [
          "Open Givebutter. Choose Transactions, then New transaction.",
          "Under Contact, find the donor’s name or create a new contact.",
          "Choose the campaign, meaning the fundraiser the donation belongs to.",
          "Enter the donation date and choose Cash or Check under Payment method. For a check, fill in the check number and deposit date when known.",
          "Enter the donation amount. Review Send a receipt, the public name and amount options, and Send admin notifications.",
          "Check the summary. When the details are right, click Record transaction."
        ],
        "links": [
          {
            "label": "Open Givebutter",
            "href": "https://dashboard.givebutter.com/"
          },
          {
            "label": "Givebutter’s cash and check instructions",
            "href": "https://help.givebutter.com/en/articles/2705864-how-to-add-and-manage-offline-transactions"
          }
        ],
        "screenshots": [
          {
            "key": "academyGivebutterDonation",
            "view": "givebutter-donation",
            "alt": "Givebutter’s blank Record new transaction form. Check is selected, showing Deposit date and Check number; Contact, Campaign and Amount are empty.",
            "beforeStep": 2,
            "framing": "full"
          }
        ]
      },
      {
        "id": "reports",
        "title": "Ask for a report",
        "text": [
          "Ask about donations or website visits. Include the dates you want to compare."
        ],
        "prompt": "How much did the library receive in donations last month, and how many people visited the website?"
      }
    ]
  },
  {
    "slug": "facebook-posts",
    "title": "Social posts",
    "summary": "Ask ChatGPT for a post, say yes, and it goes out. One place or several, now or later.",
    "parts": [
      {
        "id": "facebook",
        "title": "Post to one place",
        "text": [
          "ChatGPT writes the post and shows it to you. When you say yes, it posts to the library’s Facebook Page. You do not need to open any other website."
        ],
        "prompt": "Write a Facebook post about this: [page link].",
        "steps": [
          "Read the post ChatGPT writes and ask for any changes.",
          "Say yes to post it now.",
          "ChatGPT tells you when the post is up."
        ]
      },
      {
        "id": "several-places",
        "title": "Post to several places at once",
        "text": [
          "Ask once and name the places. ChatGPT writes a version for each one, because each works a little differently: Facebook can carry the website link, and Instagram needs a photo and a shorter caption.",
          "One yes posts to every place that is connected. Today that is the library’s Facebook Page. For a place that is not connected yet, such as Instagram, ChatGPT gives you the wording to paste there yourself."
        ],
        "prompt": "Post about this on Facebook and Instagram: [page link]. Use the photo from that page.",
        "links": [
          {
            "label": "Connect Instagram",
            "href": "/academy/facebook-posts/#buffer-connect"
          }
        ]
      },
      {
        "id": "schedule",
        "title": "Schedule posts ahead",
        "text": [
          "A post does not have to go out the moment you write it. Give ChatGPT a day and time, or plan a whole week in one message and approve it once."
        ],
        "prompt": "Plan this week’s posts: Monday about [event], Wednesday about [news] and Friday about [reminder]. Schedule each one for 9 in the morning.",
        "steps": [
          "ChatGPT shows every post with its day and time. Ask for any changes.",
          "Say yes once. ChatGPT schedules them all and tells you when each will appear.",
          "To check later, ask “What posts are scheduled?”",
          "To change one, say so: “Move Friday’s post to Saturday” or “Cancel Wednesday’s post”."
        ]
      },
      {
        "id": "every-week",
        "title": "Have ChatGPT start the week for you",
        "text": [
          "A scheduled task makes ChatGPT begin the job by itself. Each week it reads the upcoming events and news on the website, writes the posts and waits for you.",
          "Nothing is posted until you say yes. Open the task’s chat under Scheduled, read the posts and answer there."
        ],
        "prompt": "Every Monday at 9 in the morning, write this week’s posts from the events and news on our website. Show them to me with a day and time for each, and wait for my yes before posting anything.",
        "links": [
          {
            "label": "Scheduled: tasks for later",
            "href": "/academy/chatgpt-tour/#scheduled"
          }
        ]
      },
      {
        "id": "habits",
        "title": "Habits that help posts get seen",
        "text": [
          "Small, steady habits do more than one big push."
        ],
        "items": [
          {
            "label": "Keep a rhythm",
            "text": "Two or three posts a week, planned in one sitting, are easier to keep up than a post whenever someone remembers."
          },
          {
            "label": "Start from the website",
            "text": "Every event, news post and fundraiser on the website can become a post. After a website update, ask ChatGPT to share it."
          },
          {
            "label": "Add a photo",
            "text": "A real photo from the library gives people a reason to stop and look. Attach one, or ask ChatGPT to use the photo from the website page."
          },
          {
            "label": "Include the link",
            "text": "For an event or a fundraiser, ask for the website link in the post so people can act on it."
          },
          {
            "label": "Answer comments",
            "text": "A quick, friendly reply keeps people coming back. ChatGPT can help you word it."
          }
        ]
      },
      {
        "id": "after-posting",
        "title": "Comments and corrections",
        "text": [
          "To answer a comment or fix a post that is already up, open the post on Facebook or Instagram. ChatGPT cannot see or answer comments. It can help you word a reply: paste the comment and ask."
        ],
        "prompt": "Someone left this comment on our Facebook post. Help me write a friendly reply: [paste the comment]"
      },
      {
        "id": "buffer-connect",
        "title": "Add another social account",
        "text": [
          "Buffer is the service that lets ChatGPT post for the library. Only the main person for the accounts and the backup need to open it, and only to add a social account or repair its connection.",
          "Connect Instagram here once, and one yes in ChatGPT posts to Facebook and Instagram together. The library’s free Buffer plan holds up to three accounts.",
          "Buffer calls each connected social account a channel. Connecting an account requires administrator access in Buffer and permission to manage that social account."
        ],
        "steps": [
          "Open Buffer. Choose Settings, then Channels.",
          "Click Connect Channel.",
          "Choose the social network you want to add, such as Instagram or Facebook.",
          "Sign in to the account you want to connect. For a Facebook Page, sign in with the Facebook profile that manages it, then choose the library’s Page.",
          "Review the account and permissions shown, then finish the connection.",
          "Back in Channels, check that the library’s account name and picture appear in the list."
        ],
        "screenshots": [
          {
            "key": "academyBufferChannels",
            "view": "buffer-channels",
            "framing": "full",
            "beforeStep": 1,
            "alt": "Buffer’s Channels settings in a separate Safari window, with Channels selected on the left and the green Connect Channel button above the library’s Facebook Page."
          },
          {
            "key": "academyBufferConnect",
            "view": "buffer-connect",
            "framing": "full",
            "beforeStep": 3,
            "alt": "Buffer’s Connect a New Channel window showing choices including Instagram, Threads, LinkedIn, Facebook, Bluesky, YouTube and TikTok."
          }
        ],
        "links": [
          {
            "label": "Open Buffer’s channel settings",
            "href": "https://publish.buffer.com/settings/channels"
          },
          {
            "label": "Buffer’s guide to connecting accounts",
            "href": "https://support.buffer.com/articles/connecting-your-channels-to-buffer-HvWLgAJvL9"
          }
        ]
      },
      {
        "id": "buffer-reconnect",
        "title": "Reconnect an expired account",
        "text": [
          "If Buffer says a channel needs refreshing, reconnect the existing channel. Refreshing keeps its scheduled posts."
        ],
        "steps": [
          "Open Settings, then Channels.",
          "Find the affected account and choose Refresh.",
          "Sign in with the account that manages the library’s Page or profile and complete the prompts.",
          "Return to Buffer and check the connection. Then ask ChatGPT whether any posts failed while it was disconnected."
        ],
        "links": [
          {
            "label": "Buffer’s guide to refreshing a connection",
            "href": "https://support.buffer.com/articles/refreshing-a-channel-in-buffer-7oDS4jk7l1"
          }
        ]
      },
      {
        "id": "buffer-account-help",
        "title": "If the account does not appear",
        "text": [
          "Check which social account you signed in with. For Facebook, that profile needs Full control of the library’s Page.",
          "Instagram may ask you to switch the library’s profile to a professional account before it connects. That is free.",
          "If Buffer’s connection controls are unavailable, or it asks for an upgrade, tell ChatGPT what you see."
        ],
        "links": [
          {
            "label": "Get technical help",
            "href": "/academy/accounts-and-tools/#sign-in-help"
          }
        ]
      }
    ]
  },
  {
    "slug": "when-something-goes-wrong",
    "title": "Closures and problems",
    "summary": "Post a closure, cancel an event or ask for help with the website.",
    "parts": [
      {
        "id": "closure",
        "title": "Close for a day",
        "text": [
          "Give ChatGPT the date and the reason for closing. Your usual weekly hours stay the same."
        ],
        "prompt": "The library will be closed on [date] because [reason]. Add a notice to the website for that day.",
        "steps": [
          "Check the preview, then ask ChatGPT to save it.",
          "Need a Facebook post too? Ask ChatGPT to write one, then say yes to post it."
        ]
      },
      {
        "id": "cancel-event",
        "title": "Cancel or move an event",
        "text": [
          "Paste the event link into ChatGPT and give the new date, or ask to cancel. For a weekly event, say which session you mean."
        ],
        "prompt": "Cancel the [event name] session on [date]. Leave the other dates as they are."
      },
      {
        "id": "wrong-page",
        "title": "An update is missing",
        "text": [
          "Click your browser’s Reload button, usually a circular arrow near the address. If the page still looks wrong, open the chat where you requested the change. Paste the page link and explain what is missing."
        ],
        "prompt": "This page still shows the old hours: [page link]. They should be [new hours]. Can you check?"
      },
      {
        "id": "stuck-preview",
        "title": "A preview never arrives",
        "text": [
          "If ChatGPT keeps saying the preview is not ready, start a new chat, attach the file again and repeat your request.",
          "A reminder or an hourly check does not make a preview. If ChatGPT offers one for a change it has not made, say no and ask it to make the change now."
        ],
        "prompt": "Put this on the website and show me the preview. If something stops you, tell me exactly what it is."
      },
      {
        "id": "broken-link",
        "title": "A button or page is broken",
        "text": [
          "Send ChatGPT the page link and say what you clicked and what happened. Attach a screenshot if you have one."
        ],
        "prompt": "The Donate button on this page does not open: [page link]. Can you check what is wrong?"
      },
      {
        "id": "website-emails",
        "title": "An email you are not sure about",
        "text": [
          "The services behind the website send emails from time to time: notices, receipts, price changes and warnings. Most need nothing from you.",
          "Copy the whole email into ChatGPT, or attach a screenshot of it, and ask. ChatGPT will tell you whether anything needs doing, what the email means and what to do next.",
          "An email titled “Website check needs attention” usually clears up by itself, and a second email says it is resolved. You can still ask ChatGPT to check."
        ],
        "prompt": "Is this email important? Do we need to do anything? [paste the email here]",
        "steps": [
          "Do not click links in an email you were not expecting. Ask ChatGPT first.",
          "Never type a password or a sign-in code into ChatGPT.",
          "If the email is a bill or asks for payment, ChatGPT will say what it is for. The board decides whether to pay."
        ]
      },
      {
        "id": "access",
        "title": "You cannot sign in",
        "text": [
          "Tell ChatGPT which website you are opening and what happens when you try to sign in. Do not share your password in the chat."
        ],
        "links": [
          {
            "label": "Get technical help",
            "href": "/academy/accounts-and-tools/#sign-in-help"
          }
        ]
      }
    ]
  },
  {
    "slug": "practice-with-a-buddy",
    "title": "Examples",
    "summary": "Choose an idea to open a ready-written message in ChatGPT. Read it, then send it.",
    "parts": [
      {
        "title": "Turn a flyer into a Facebook post",
        "icon": "image",
        "text": [],
        "prompt": "Help me turn a flyer into a Facebook post. Ask me to attach it, then give me two versions to choose from."
      },
      {
        "title": "Dream up a book display",
        "icon": "books",
        "text": [],
        "prompt": "Suggest five book-display themes, with a sign for each. First ask who the display is for and what books we have."
      },
      {
        "title": "Plan a rainy-day activity",
        "icon": "palette",
        "text": [],
        "prompt": "Plan a 20-minute activity using paper, crayons and tape. Ask the children’s ages and group size first."
      },
      {
        "title": "Get a book club talking",
        "icon": "chat",
        "text": [],
        "prompt": "Help me prepare six book-club questions. Ask which book we are reading and whether everyone has finished it."
      },
      {
        "title": "Turn notes into a newsletter",
        "icon": "mail",
        "text": [],
        "prompt": "Turn my notes into a short library newsletter. Ask me to paste them, then help me fill in any missing details."
      },
      {
        "title": "Make a meeting to-do list",
        "icon": "checklist",
        "text": [],
        "prompt": "Turn my meeting notes into a to-do list with names and deadlines. Ask me to paste the notes first."
      },
      {
        "title": "Write the words for a poster",
        "icon": "poster",
        "text": [],
        "prompt": "Help me write an event poster. Ask for the details one question at a time, then suggest a headline and short invitation."
      },
      {
        "title": "Invite someone to volunteer",
        "icon": "people",
        "text": [],
        "prompt": "Help me invite new volunteers. Ask about the jobs, time commitment and how to get in touch. Write a Facebook post and newsletter paragraph."
      },
      {
        "title": "Say thank you",
        "icon": "heart",
        "text": [],
        "prompt": "Help me write a short thank-you card. Ask who it is for and how they helped the library."
      },
      {
        "title": "Share an announcement in Spanish",
        "icon": "languages",
        "text": [],
        "prompt": "Translate my announcement into friendly Spanish. Ask me to paste it. Keep the names, dates, times and links unchanged."
      },
      {
        "title": "Answer a visitor’s question",
        "icon": "reply",
        "text": [],
        "prompt": "Help me answer a visitor’s question. Ask for their question and the facts I know, then draft a friendly reply."
      },
      {
        "title": "Plan a week of social posts",
        "icon": "calendar",
        "text": [],
        "prompt": "Plan three social posts for this week. Ask what is happening and what photos we have, then show me each post with a day and time. Schedule them when I say yes."
      },
      {
        "title": "Freshen up a website page",
        "icon": "pencil",
        "text": [],
        "prompt": "Help me rewrite a website page. Ask for the link and what needs changing, then show me a draft."
      },
      {
        "title": "Make sense of a report",
        "icon": "chart",
        "text": [],
        "prompt": "Explain a report in plain language. Ask me to share it and what I want to know, then summarize the main points."
      },
      {
        "title": "Get ready for an event",
        "icon": "clipboard",
        "text": [],
        "prompt": "Make a checklist for an event. Ask about the event and volunteers, then list jobs for before, during and after."
      },
      {
        "title": "Practice adding an event",
        "icon": "practice",
        "text": [],
        "prompt": "Let’s practice adding a fictional book sale, without changing the website or sending anything. Ask me one question at a time, then show me the event description."
      }
    ]
  },
  {
    "slug": "accounts-and-tools",
    "title": "Accounts and websites",
    "summary": "The websites you may use, who manages the accounts and how to add a person.",
    "parts": [
      {
        "id": "sign-in-help",
        "title": "Get technical help",
        "text": [
          "The accounts belong to the library. For technical help, use ChatGPT.",
          "For a broken page or a missing update, share the page link and what went wrong. The board answers questions about library facts and approvals."
        ],
        "links": [
          {
            "label": "Get help with a website problem",
            "href": "/academy/when-something-goes-wrong/"
          },
          {
            "label": "Website systems",
            "href": "/academy/website-systems/"
          }
        ]
      },
      {
        "id": "who-is-in-charge",
        "title": "Who is in charge of the accounts",
        "text": [
          "The library owns every account, and the board decides who may use them. One board member is the main person for the website and its accounts, and a second board member is the backup. Their names are in the private account list.",
          "Volunteers do not need to open the behind-the-scenes services, because ChatGPT works with them for you."
        ],
        "items": [
          {
            "label": "Board only",
            "text": "Adding or removing a person, changing a password, paying a bill, renewing the web address and closing an account."
          },
          {
            "label": "Any trained volunteer",
            "text": "Asking ChatGPT for website updates, posts, newsletters and reports from the library’s ChatGPT account."
          },
          {
            "label": "ChatGPT",
            "text": "Everything technical: the website files, previews, saving, repairs and checking that the website works."
          }
        ]
      },
      {
        "id": "password-list",
        "title": "The master password list",
        "text": [
          "The board keeps one master password list with the sign-in for every library account. The main person and the backup each know where it is.",
          "The list is private. It never goes in ChatGPT, in an email, on the website or in a shared document."
        ],
        "steps": [
          "When a password changes, update the list the same day and tell the backup.",
          "After changing the ChatGPT password, send ChatGPT “turn repairs back on”. A new password pauses automatic repairs until you do.",
          "Not sure which account something uses? Ask ChatGPT. It can tell you the account and how to sign in, but it never needs the password."
        ],
        "links": [
          {
            "label": "If automatic repairs are paused",
            "href": "/academy/automatic-repairs/"
          }
        ]
      },
      {
        "id": "add-a-person",
        "title": "Add a new person",
        "text": [
          "Most library work happens in the library’s one ChatGPT account. A new volunteer does not need an account of their own. The board gives them the library’s ChatGPT sign-in from the master password list.",
          "The library’s ChatGPT plan has one sign-in that everyone shares, so there are no extra seats to add. If the board ever wants a separate ChatGPT sign-in for each person, that is a different plan. Ask ChatGPT before changing anything, so the library’s plugin, connections and scheduled tasks keep working."
        ],
        "items": [
          {
            "label": "ChatGPT",
            "text": "A shared library sign-in. The board shares it from the master password list."
          },
          {
            "label": "Givebutter",
            "text": "Each person has their own sign-in. A Givebutter admin invites them and chooses what they are allowed to do."
          },
          {
            "label": "Facebook",
            "text": "People post from their own Facebook account. Someone who already manages the library’s Page adds them."
          },
          {
            "label": "Everything else",
            "text": "Nobody needs their own account. ChatGPT handles those services."
          }
        ],
        "prompt": "We have a new volunteer who will help with [job]. What access do they need, and how do we add them?",
        "steps": [
          "Give the new person only what their job needs.",
          "Have them read Start here in this academy and send a first message in ChatGPT.",
          "When someone stops volunteering, remove their Givebutter and Facebook access, change the shared passwords they knew and update the master password list."
        ]
      },
      {
        "id": "reconnect",
        "title": "Reconnect a plugin",
        "text": [
          "If a ChatGPT plugin shows a Reconnect button, click it and sign in with the library account.",
          "When reconnecting visitor reports, Google may ask you to confirm on the library Google account’s phone. If you get stuck, tell ChatGPT what you see."
        ]
      }
    ]
  },
  {
    "slug": "website-systems",
    "title": "Website systems",
    "summary": "The services that keep the website running.",
    "parts": [
      {
        "id": "how-it-works",
        "title": "From a request to the website",
        "text": [
          "For everyday updates, start in ChatGPT. These services do the work behind it:",
          "Sanity stores the events, hours, news, photos and newsletter files.",
          "GitHub keeps the website files and checks proposed changes. It prepares the preview.",
          "Cloudflare serves the finished website to visitors after the change is approved.",
          "Codex changes the website’s design and how its features work. ChatGPT sends that work to Codex for you."
        ]
      },
      {
        "id": "technical-words",
        "title": "Words you might come across",
        "text": [
          "A pull request is a proposed change waiting to be checked and saved. A repository is the collection of website files in GitHub.",
          "Publishing or deployment means putting the finished update on the public website. Publishing content in Sanity and updating the public website are separate steps; the assistant handles the save process.",
          "A domain is the website’s address. Squarespace manages the registration and renewal of cottonwoodcommunitylibrary.com. Cloudflare hosts the current website."
        ]
      },
      {
        "id": "technical-help",
        "title": "Get technical help",
        "text": [
          "Tell ChatGPT what you need help with. Include the page link or the message you see."
        ],
        "links": [
          {
            "label": "Get technical help",
            "href": "/academy/accounts-and-tools/#sign-in-help"
          }
        ]
      }
    ]
  },
  {
    "slug": "automatic-repairs",
    "title": "If automatic repairs are paused",
    "summary": "Turn automatic repairs back on through ChatGPT.",
    "parts": [
      {
        "id": "turn-repairs-back-on",
        "title": "Turn repairs back on",
        "text": [
          "The weekly report may say automatic repairs are paused even while the website still works."
        ],
        "prompt": "turn repairs back on",
        "steps": [
          "Send “turn repairs back on” to ChatGPT.",
          "Open the link it gives you: auth.openai.com/codex/device.",
          "Sign in with the library email and ChatGPT password. Do not choose Continue with Google.",
          "Enter the short code from the assistant and click Continue.",
          "Wait for the assistant to say automatic repairs are back on."
        ]
      },
      {
        "id": "use-your-code",
        "title": "Use only the assistant’s code",
        "text": [
          "Only type codes ChatGPT gives you. If a code expires or something looks wrong, return to the chat and tell the assistant."
        ]
      }
    ]
  }
];

export const quickReference = [
  [
    "Add an event",
    "In ChatGPT: “Add an event to the website.” Give it the name, date, start and end times, location and cost."
  ],
  [
    "Correct a page",
    "Paste the page link into ChatGPT and say what to change. Open the preview, then reply “Yes, save it” when it is right."
  ],
  [
    "Upload the newsletter",
    "Attach the PDF in ChatGPT and say “Put this on the website as the latest newsletter.”"
  ],
  [
    "Email the newsletter",
    "Ask ChatGPT to write the email. In Givebutter, open Engage → Emails → New Email. Paste the email and select Library Newsletter under Tags."
  ],
  [
    "Find newsletter subscribers",
    "In Givebutter, open Contacts → Filter → Tags → Library Newsletter."
  ],
  [
    "Record cash or a check",
    "In Givebutter, open Transactions → New Transaction. Choose the fundraiser and the person’s name, enter the amount and date, select Cash or Check, then save."
  ],
  [
    "Post on social media",
    "Ask ChatGPT to write the post. Read it, then say yes. It posts to the library’s Facebook Page. Give a day and time to post it later."
  ],
  [
    "Announce a closure",
    "In ChatGPT: “The library is closed on [date] because [reason]. Add a website notice for that day.”"
  ]
];
