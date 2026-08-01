# Deploying Flames Food Et Al

From local project to live website, and how to push changes afterwards.

---

## Step 0 — Move the project somewhere permanent

**Do this first.** The project is currently sitting inside a temporary Claude
session folder, which can be cleared. Losing it after deployment would be
painful.

Close VS Code, open PowerShell, and run:

```powershell
mkdir C:\Users\sammy\Projects
move "C:\Users\sammy\AppData\Local\Packages\Claude_pzs8sxrjxfjjc\LocalCache\Roaming\Claude\local-agent-mode-sessions\895e1e94-b578-4127-810e-c0750316ed80\46602e19-f96a-4358-a483-c9e1e89fc8d7\local_f3c993bc-2104-4da6-b8ac-0676328c5704\outputs\flames-food-et-al" "C:\Users\sammy\Projects\"
```

Then open `C:\Users\sammy\Projects\flames-food-et-al` in VS Code.

If the move is slow, delete the `node_modules` folder first (it's ~400MB and
gets rebuilt by `npm install`), move, then reinstall.

---

## Step 1 — Check Git is installed

In the VS Code terminal:

```bash
git --version
```

If that errors, install Git from https://git-scm.com/download/win — accept every
default, then restart VS Code.

---

## Step 2 — Put the project under version control

```bash
git init
git add .
git commit -m "Flames Food Et Al website"
```

`.gitignore` already excludes `node_modules` and `.next`, so only your actual
source code is committed.

This alone is worth doing even without deploying — it's your undo button and
your backup.

---

## Step 3 — Push it to GitHub

1. Create a free account at https://github.com if you don't have one.
2. Click **+** (top right) → **New repository**.
3. Name it `flames-food-et-al`. Choose **Private**.
4. Do **not** tick "Add a README" — the project already has one.
5. Click **Create repository**.

GitHub then shows a set of commands. Use the ones under
*"…or push an existing repository"*:

```bash
git remote add origin https://github.com/YOUR-USERNAME/flames-food-et-al.git
git branch -M main
git push -u origin main
```

You'll be asked to sign in the first time.

---

## Step 4 — Deploy on Vercel

1. Go to https://vercel.com and **Sign up with GitHub**.
2. Click **Add New… → Project**.
3. Find `flames-food-et-al` in the list and click **Import**.
4. Vercel detects Next.js automatically — leave the build settings alone.
5. Open **Environment Variables** and add:

   | Name | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | `https://flamesrestaurant.com` |

   Use the real domain even though it isn't connected yet — this keeps the SEO
   tags pointing at the eventual address rather than the temporary one.

6. Click **Deploy** and wait a couple of minutes.

You'll get a URL like `flames-food-et-al.vercel.app`. That's the live site —
send it to the client.

---

## Step 5 — Connect the real domain (when she's bought it)

1. In Vercel: **Project → Settings → Domains**.
2. Enter `flamesrestaurant.com` and click **Add**.
3. Vercel shows DNS records to enter at whoever sold her the domain.
4. Copy those records across. It usually goes live within an hour.

---

## Making changes after deployment

This is the part that matters day to day:

```bash
# 1. edit files in VS Code, check them locally
npm run dev

# 2. when happy, publish
git add .
git commit -m "describe what changed"
git push
```

Vercel sees the push and rebuilds automatically. About a minute later the live
site is updated. No re-uploading, no manual deploy.

**If a change breaks something**, Vercel keeps every previous deployment.
Go to the **Deployments** tab, find the last good one, and click
**Promote to Production**. The site reverts instantly.

---

## Common gotchas

**Build fails on Vercel but works locally.** Run `npm run build` on your machine
first — it catches the same errors Vercel will.

**Changed `site.ts` but the live site looks the same.** Hard-refresh with
`Ctrl+Shift+R`. Browsers cache aggressively.

**Images not updating.** Same cause. Next.js caches optimised images separately,
so a hard refresh is needed after replacing a photo.

**Env var added but not applied.** Environment variables only take effect on a
new build. In Vercel go to **Deployments → … → Redeploy**.
