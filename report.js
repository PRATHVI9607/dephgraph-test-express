// Render a release report from the GitHub API.
const got = require("got");
const Handlebars = require("handlebars");

const template = Handlebars.compile("{{#each releases}}- {{tag_name}}\n{{/each}}");

module.exports = async function releaseReport(repo) {
  const releases = await got(`https://api.github.com/repos/${repo}/releases`, { timeout: 5000 }).json();
  return template({ releases });
};
