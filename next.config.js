// GitHub Pages serves plain files from /meeting-notes, so we export static HTML.
const isProduction = process.env.NODE_ENV === "production";

export default {
  output: "export",
  basePath: isProduction ? "/meeting-notes" : "",
};
