import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import vue from "@vitejs/plugin-vue";
import "./vendor/protonemedia/laravel-splade/scripts/check-installed.mjs";

export default defineConfig({
    plugins: [
        laravel({
            input: "resources/js/app.js",
            ssr: "resources/js/ssr.js",
            refresh: true,
        }),
        vue({
            template: {
                transformAssetUrls: {
                    base: null,
                    includeAbsolute: false,
                },
            },
        }),
    ],

    resolve: {
        dedupe: ["vue", "axios"],
        preserveSymlinks: false,
    },

    optimizeDeps: {
        exclude: ["jodit"],
    },

    ssr: {
        noExternal: [
            "vue",
            "@protonemedia/laravel-splade",
        ],
    },
});
