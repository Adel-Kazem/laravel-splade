<script>
import {
    ref, shallowRef, reactive, computed, watch, proxyRefs, inject,
    effectScope, onScopeDispose, onMounted, onActivated, onDeactivated,
} from "vue";

function decode(value) {
    return new TextDecoder().decode(
        Uint8Array.from(atob(value), c => c.charCodeAt(0))
    );
}

function every(ms, fn) {
    const id = setInterval(fn, ms);
    onScopeDispose(() => clearInterval(id));
    fn();
}

export default {
    name: "SpladeSetup",
    inheritAttrs: false,

    props: {
        source: { type: String, required: true },
        payload: { type: String, required: true },
        label: { type: String, default: "SpladeSetup" },
        data: null,
        form: null,
    },

    setup(p, { slots }) {
        const $splade = inject("$splade");
        const stack = inject("stack", 0);
        const state = shallowRef(null);
        const active = ref(false);
        const jobs = [];

        onMounted(() => {
            let phase = "decode";

            try {
                const code = decode(p.source);
                const server = JSON.parse(decode(p.payload));

                const api = {
                    ref, reactive, computed, watch,
                    $splade, server,
                    stores: p,
                    onActive: fn => jobs.push(fn),
                };

                phase = "compile";

                if (!code.trim()) {
                    throw new Error("Missing <x-slot:code>");
                }

                const run = new Function(
                    ...Object.keys(api),
                    '"use strict";\n' + code
                );

                phase = "setup";

                const out = run(...Object.values(api));

                if (!out || Object.getPrototypeOf(out) !== Object.prototype) {
                    throw new TypeError(
                        "Return a plain object synchronously"
                    );
                }

                state.value = proxyRefs(out);
                active.value = true;
            } catch (error) {
                console.error(`[${p.label}] ${phase} failed`, error);
            }
        });

        onActivated(() => { active.value = true; });
        onDeactivated(() => { active.value = false; });

        watch(
            () => active.value && !!state.value
                && $splade.currentStack.value === stack,

            (visible, _, dispose) => {
                if (!visible) return;

                const scope = effectScope();
                dispose(() => scope.stop());

                try {
                    scope.run(() => {
                        const controller = new AbortController();

                        onScopeDispose(() => controller.abort());

                        for (const job of jobs) {
                            job({
                                signal: controller.signal,
                                every,
                                cleanup: onScopeDispose,
                            });
                        }
                    });
                } catch (error) {
                    scope.stop();
                    console.error(`[${p.label}] onActive failed`, error);
                }
            },

            { flush: "post" }
        );

        return () => state.value
            ? slots.default?.(state.value)
            : null;
    },
};
</script>
