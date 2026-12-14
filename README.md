# মাদানী ফুল ২ডি — 9:16 2D animation (React + Remotion)

Audio: dawateislami.m4a   Word timings: dawateislami.json (244 words, millisecond accurate karaoke subtitles)

## GitHub Actions
GitHub only runs workflows from `.github/workflows/`. This zip is flat (no subfolders), so
after uploading the files to your repo:
1. In GitHub press Add file > Create new file, type the name `.github/workflows/render.yml`
2. Paste the contents of `render.yml` from this zip, commit.
3. Actions tab > "Render মাদানী ফুল ২ডি" > Run workflow > choose `hd`, `4k` or `both`.
4. Download the `madani-ful-2d` artifact: MP4 + thumbnail PNG.

## Local
    npm install
    npm run dev          # Remotion Studio
    npm run render:hd    # 1080x1920
    npm run render:4k    # 2160x3840
    npm run thumb:hd     # thumbnail PNG (thumb:4k for 4K)

## Files (all in one folder)
- CharChild.tsx / CharFather.tsx / CharMother.tsx / CharHost.tsx — every character is drawn in code (SVG), each in its own file
- Props.tsx — backgrounds and props   Scenes.tsx — 17 scenes   Video.tsx — timeline + audio
- Overlay.tsx — karaoke subtitles, page-name badge, progress bar   Thumbnail.tsx — thumbnail still
