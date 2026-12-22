<script>
import Axios from "axios";
import debounce from "lodash-es/debounce";

export default {
    name: "SpladeDefer",

    props: {
        url: {
            type: String,
            required: true,
        },
        method: {
            type: String,
            default: "GET",
        },
        acceptHeader: {
            type: String,
            default: "application/json",
        },
        headers: {
            type: Object,
            default: () => ({}),
        },
        poll: {
            type: Number,
            default: null,
        },
        default: {
            type: Object,
            default: () => ({}),
        },
        request: {
            type: Object,
            default: () => ({}),
        },
        manual: Boolean,
        watchDebounce: {
            type: Number,
            default: 0,
        },
        watchValue: {
            default: null,
        },
    },

    emits: ["success", "error"],

    data() {
        return {
            response: { ...this.default },
            processing: false,
        };
    },

    created() {
        this.timer = null;
        this.paused = false;
        this.started = false;
        this.generation = 0;

        this.later = debounce(
            () => this.performRequest(),
            this.watchDebounce
        );
    },

    mounted() {
        if (!this.manual) {
            this.$nextTick(this.performRequest);
        }
    },

    deactivated() {
        this.pause();
    },

    activated() {
        if (!this.paused) return;

        this.paused = false;

        if (this.started) {
            this.schedulePoll();
        }
    },

    beforeUnmount() {
        this.pause();
    },

    watch: {
        poll(ms) {
            this.clearPoll();

            if (this.paused || !(ms > 0)) return;

            if (!this.manual) {
                this.performRequest();
            } else if (this.started) {
                this.schedulePoll();
            }
        },

        watchValue: {
            deep: true,

            handler() {
                if (this.paused) return;

                this.processing = true;

                if (this.watchDebounce) {
                    this.later();
                } else {
                    this.performRequest();
                }
            },
        },
    },

    methods: {
        clearPoll() {
            clearTimeout(this.timer);
            this.timer = null;
        },

        pause() {
            this.paused = true;
            this.generation++;
            this.clearPoll();
            this.later.cancel();
            this.processing = false;
        },

        schedulePoll() {
            this.clearPoll();

            if (this.paused || !(this.poll > 0)) return;

            this.timer = setTimeout(() => {
                this.timer = null;

                if (this.paused) return;

                if (
                    typeof document !== "undefined"
                    && document.hidden
                ) {
                    this.schedulePoll();
                    return;
                }

                this.performRequest();
            }, this.poll);
        },

        performRequest() {
            if (this.paused) return;

            this.started = true;
            this.processing = true;

            const generation = this.generation;

            const headers = this.acceptHeader
                ? { Accept: this.acceptHeader }
                : {};

            const config = {
                url: this.url,
                method: this.method,
                headers: { ...headers, ...this.headers },
            };

            if (Object.keys(this.request).length) {
                config.data = this.request;
            }

            Axios(config)
                .then(({ data }) => {
                    if (generation !== this.generation) return;

                    this.response = data;
                    this.processing = false;
                    this.$emit("success", data);
                })
                .catch(() => {
                    if (generation !== this.generation) return;

                    this.processing = false;
                    this.$emit("error");
                });

            this.schedulePoll();
        },
    },

    render() {
        return this.$slots.default?.({
            processing: this.processing,
            response: this.response,
            reload: this.performRequest,
        });
    },
};
</script>
