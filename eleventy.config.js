export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy("styles");
  eleventyConfig.addPassthroughCopy("resume.pdf");
  eleventyConfig.addPassthroughCopy("robots.txt");

  eleventyConfig.addFilter("formatDate", (value) => {
    if (value instanceof Date) {
      return value.toISOString().slice(0, 10);
    }
    return String(value ?? "");
  });

  return {
    dir: {
      input: ".",
      output: "_site",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
