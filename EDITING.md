# How to edit the site

You don't need to install anything. Everything is edited on github.com.

## The 5-minute version
1. Open the file you want to change (list below) on github.com.
2. Click the pencil icon (✏️) in the top right of the file.
3. Change the words **inside the quotes**. Don't change indentation or the words before the colon.
4. Scroll down, click **Commit changes**.
5. Wait 1–2 minutes and refresh the site. If it didn't change, check the **Actions** tab: a red ✗ means something in the file is broken. Open the file's **History**, compare with the last working version, and fix it.

## Which file changes what
| I want to change… | Edit this file |
|---|---|
| Next meeting | `_data/meeting.yml` |
| Upcoming events | `_data/events.yml` |
| Homepage words and photos | `_data/home.yml` |
| The "Join the club" link, site description | `_config.yml` |
| Club color | `assets/css/style.css` (the `--purple` line at the top) |

## Adding a photo
1. Make it smaller first: about 1600 px wide, under ~400 KB. (Free: squoosh.app.)
2. Go to the `assets/images` folder → **Add file** → **Upload files**.
3. Use a simple name like `soccer-fall-2026.jpg` (lowercase, no spaces).
4. Put its path in the data file, e.g. `src: "/assets/images/soccer-fall-2026.jpg"`.
5. Always fill in `alt`: one sentence saying what's in the photo, for people using screen readers.

## Privacy rules (please follow these)
- **Photos:** only use photos that everyone clearly visible in them has approved. For photos taken at a care home, the **facility must approve them too**, and residents should never be identifiable without the facility's OK.
- **Names:** first name + last initial only (e.g. "Maya R."). No emails or phone numbers.
- **Facts about Alzheimer's:** link the source (e.g. the Alzheimer's Association Facts and Figures report). For medical info, link to alz.org instead of writing it ourselves.
- **Alzheimer's Association logo:** don't use it unless the club has written permission.
