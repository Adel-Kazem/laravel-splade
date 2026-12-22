import { createRequire } from "node:module";
import { resolve, dirname, join } from "node:path";
import { readFileSync, readdirSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";

const require = createRequire(resolve("package.json"));
const name = "@protonemedia/laravel-splade";
const source = resolve("vendor/protonemedia/laravel-splade");

const installed = dirname(
    dirname(require.resolve(`${name}/dist/style.css`))
);

const manifest = dir =>
    JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));

const expected = manifest(source);
const actual = manifest(installed);

function fail(file) {
    throw new Error(
        `Splade mismatch: ${file}. Refresh the npm lock and run npm ci.`
    );
}

for (const key of [
    "version", "exports", "dependencies", "peerDependencies",
]) {
    if (!isDeepStrictEqual(expected[key], actual[key])) fail(key);
}

function compare(relative) {
    for (const entry of readdirSync(join(source, relative), {
        withFileTypes: true,
    })) {
        const file = join(relative, entry.name);

        if (entry.isDirectory()) {
            compare(file);
            continue;
        }

        if (!readFileSync(join(source, file))
            .equals(readFileSync(join(installed, file)))) {
            fail(file);
        }
    }
}

compare("dist");
