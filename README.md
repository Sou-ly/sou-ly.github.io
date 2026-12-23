# Souleyman Boudouh

[Live site](https://sou-ly.github.io/) · [Edit text in GitHub](https://github.com/Sou-ly/sou-ly.github.io/edit/main/index.html) · [Check deployment](https://github.com/Sou-ly/sou-ly.github.io/actions)

## Updating the site

Open the edit link above while signed in. Search for a sentence, change it, then choose **Commit changes**. Commits to `main` publish through GitHub Pages. Refresh the live page after the Pages deployment finishes.

| To update | Edit |
|---|---|
| Bio, affiliations and profile links | The header of [index.html](index.html). Update the description in the head when affiliations change. |
| Papers | Copy an article inside the papers section. Change the title, authors, venue, results and links. Upload the public PDF and thumbnail to [assets](assets/). Copy a page in papers/, update its abstract, author and citation metadata, and list the page in sitemap.xml. |
| Open source or jobs | Edit the matching dt and dd pair in [index.html](index.html). |
| Portfolio projects | Edit the matching dt and dd pair in [portfolio/index.html](portfolio/index.html). |
| Résumé | Replace assets/souleyman-boudouh.pdf with the public copy and increment the version in both résumé links. |
| Portrait or social preview | Replace assets/profile.jpg or assets/preview.png. These are static images. |
| Typography and layout | [style.css](style.css) |

## Working with a coding assistant

Give the assistant this repository URL and describe the change. Specify whether you want a preview or a live update. Publishing needs an authenticated session with write access. A read-only assistant can supply a patch.

Keep the page restrained, responsive and papers first. Use verifiable results and preserve benchmark context. Only commit public materials.

No build step. Preview locally with `python3 -m http.server 8000 --bind 127.0.0.1` and visit http://127.0.0.1:8000. Check the page at desktop and phone widths, then verify the deployed page and changed links.
