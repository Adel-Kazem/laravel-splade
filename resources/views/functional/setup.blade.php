<SpladeSetup
    v-slot="s"
    label="{{ $label }}"
    source="{{ base64_encode((string) ($code ?? '')) }}"
    payload="{{ base64_encode(json_encode($initial, JSON_THROW_ON_ERROR)) }}"
    {{ $attributes->only([':data', ':form']) }}
>
    {{ $slot }}
</SpladeSetup>
