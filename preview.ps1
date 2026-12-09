# Preview the site locally, the same way GitHub Pages builds it.
# Needs Docker Desktop running. Then open http://localhost:4000/Portfolio/
# Pages rebuild when you save a file; refresh the browser to see changes. Ctrl+C to stop.

# Fetch live GitHub data (dates, stars, recent repos) first, as the real build does. Needs Node.
if (Get-Command node -ErrorAction SilentlyContinue) { node .github/scripts/fetch-github.mjs }

docker run --rm -it -p 4000:4000 -v "${PWD}:/site" -w /site ruby:3.3 bash -c "gem install github-pages webrick --no-document -q && jekyll serve --drafts --host 0.0.0.0 --force_polling"
