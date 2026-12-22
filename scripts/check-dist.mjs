import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

const npm = process.platform === "win32" ? "npm.cmd" : "npm";

execFileSync(npm, ["run", "build"], {
    stdio: "inherit",
    shell: process.platform === "win32",
});

for (const file of [
    "dist/protone-media-laravel-splade.js",
    "dist/protone-media-laravel-splade.cjs",
    "dist/style.css",
    "dist/jodit.css",
]) {
    if (!existsSync(file)) throw new Error(`Missing ${file}`);

    execFileSync("git", ["ls-files", "--error-unmatch", file], {
        stdio: "ignore",
    });
}

const changes = execFileSync("git", [
    "status", "--porcelain", "--untracked-files=all", "--", "dist",
], { encoding: "utf8" });

if (changes.trim()) {
    console.error(changes);
    throw new Error("Rebuild and commit the complete dist directory.");
}

console.log("Splade dist matches the source.");
