module.exports = function (eleventyConfig) {
  // Copy static assets (CSS, JS, fonts, images) straight through to output
  eleventyConfig.addPassthroughCopy("assets");

  // Copy the admin folder (Decap CMS) straight through, untouched
  eleventyConfig.addPassthroughCopy("admin");

  // PWA files — plain static files, not templated, copied straight to output root
  eleventyConfig.addPassthroughCopy("src/manifest.json");
  eleventyConfig.addPassthroughCopy("src/sw.js");

  // Collection: every article, all stored flat in src/content/articles/, sorted newest first
  eleventyConfig.addCollection("articles", function (collectionApi) {
    return collectionApi
      .getFilteredByGlob("src/content/articles/*.md")
      .sort((a, b) => b.date - a.date); // newest first
  });

  // Per-category collections — filtered by the "category" front-matter field,
  // NOT by subfolder, since all articles live flat in src/content/articles/
  const categories = ["tafsir", "hadith", "fiqh", "history", "research"];
  categories.forEach((cat) => {
    eleventyConfig.addCollection(cat, function (collectionApi) {
      return collectionApi
        .getFilteredByGlob("src/content/articles/*.md")
        .filter((item) => item.data.category === cat);
    });
  });

  return {
    dir: {
      input: "src",
      includes: "_layouts", // dedicated includes folder — must differ from input root or Eleventy excludes everything from output
      data: "_data",
      output: "_site"
    },
    templateFormats: ["html", "md", "njk"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
