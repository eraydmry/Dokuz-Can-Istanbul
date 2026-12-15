const fs = require("fs"), esbuild = require("esbuild");
const read = (p) => fs.readFileSync(p, "utf8"), enc = (p, t) => "data:" + t + ";base64," + fs.readFileSync(p).toString("base64");
let html = read("index.html"), fonts = "", lic = "";
for (let [name, weight, style] of [["cormorant-garamond", 600, "normal"], ["cormorant-garamond", 600, "italic"], ["manrope", 600, "normal"], ["manrope", 800, "normal"]]) {
  const dir = require("path").dirname(require.resolve("@fontsource/" + name + "/package.json")) + "/";
  for (let set of ["latin-ext", "latin"]) fonts += "@font-face{font-family:" + (name === "manrope" ? "Sans" : "Story") + ";font-weight:" + weight + ";font-style:" + style + ";src:url(" + enc(dir + "files/" + [name, set, weight, style].join("-") + ".woff2", "font/woff2") + ') format("woff2");' + (set === "latin" ? "unicode-range:U+0000-00FF,U+2000-206F;" : "") + "}\n";
  if (!lic.includes(name)) lic += name + "\n" + read("lisanslar/" + name + ".txt") + "\n";
}
let assets = {};
for (let name of fs.readdirSync("assets")) assets[name.split(".")[0]] = enc("assets/" + name, "image/webp");
let cover = assets.title;
delete assets.title;
let source = "import * as T from 'three';\n" + ["render", "city", "world", "skyline", "anatomy", "cat", "tale", "sound", "paths", "play", "tram", "ada", "mirrors", "letters", "side", "ui", "main"].map((f) => read(f + ".js")).join("\n");
const js = esbuild.buildSync({ stdin: { contents: source, resolveDir: process.cwd() }, bundle: true, minify: true, write: false, legalComments: "inline", target: "es2020" }).outputFiles[0].text;
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/Dokuz Can.html", html.replace("/*fonts*/", () => fonts).replace("TITLE_IMG", cover).replace("/*code*/", () => "const ASSETS=" + JSON.stringify(assets) + ";" + js.replaceAll("<\/script", "<\\/script>")) + "\n<!--\n" + (read("lisanslar/three.txt") + "\n" + lic).replaceAll("--", "- -") + "\n-->");
