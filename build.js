import fs from "fs";
import nunjucks from "nunjucks";

// Configure nunjucks to read from current directory
nunjucks.configure(".", { autoescape: true });

const pages = ["index", "about", "contact", "login", "register"];

if (!fs.existsSync("docs")) {
  fs.mkdirSync("docs");
}

pages.forEach((page) => {
  const html = nunjucks.render(`${page}.njk`);
  fs.writeFileSync(`docs/${page}.html`, html, "utf-8");
  console.log(`✅ Rendered ${page}.njk → docs/${page}.html`);
});
