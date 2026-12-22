@php
    $flatpickrOptions = $flatpickrOptions();
    // Chrome Android shows its key/card/pin row above the keyboard on every
    // one-line <input>, whatever autocomplete says - never on a <textarea>. So a plain text field renders as a ONE-LINE textarea
    // (rows=1, no wrap, Enter = submit like an input, no new lines). Kept as a real <input>: any other type (email, password, number,
    // date...), date pickers, fields with prepend/append (they use the input scope), a caller's own autocomplete token (login, billing,
    // address autofill must keep working), or :native="true".
    $asTextarea = $type === 'text' && !$flatpickrOptions && !$prepend && !$append
        && !$attributes->has('autocomplete') && !$attributes->has('native');
@endphp

@if($asTextarea)
<SpladeTextarea
        {{ $attributes->only(['v-if', 'v-show', 'v-for', 'class'])->class(['hidden' => $isHidden()]) }}
        :autosize="false"
        v-model="{{ $vueModel() }}"
>
    <div class="group block">
        <div class="flex items-center">
            @includeWhen($label, 'splade::form.label', ['label' => $label])
            @isset($afterLabel)
                <div>
                    {{ $afterLabel }}
                </div>
            @endisset
        </div>

        <div class="flex rounded-xl border border-stone-200 dark:border-stone-800 shadow-sm overflow-hidden bg-white dark:bg-stone-900 transition-all focus-within:ring-2 focus-within:ring-indigo-500/10 focus-within:border-indigo-500">
            <textarea {{ $attributes->except(['v-if', 'v-show', 'v-for', 'class', 'type', 'native'])->class([
                'block w-full border-0 focus:ring-0 bg-transparent px-3 py-2 sm:px-4 sm:py-3 text-sm outline-none transition-all placeholder:text-stone-400 dark:placeholder:text-stone-500',
            ])->merge([
                'name' => $name,
                'rows' => 1,
                'wrap' => 'off',
                'enterkeyhint' => 'done',
                'data-one-line' => '1',
                'style' => 'resize:none;overflow:hidden;white-space:pre;',
                'data-validation-key' => $validationKey(), 'autocomplete' => config('forms.field_autocomplete'),
                'v-model' => $vueModel(),
                '@keydown.enter.prevent' => '$event.target.form && $event.target.form.requestSubmit()',
            ]) }}></textarea>
        </div>
    </div>

    @include('splade::form.help', ['help' => $help])
    @includeWhen($showErrors, 'splade::form.error', ['name' => $validationKey()])
</SpladeTextarea>
@else
<SpladeInput
        {{ $attributes->only(['v-if', 'v-show', 'v-for', 'class'])->class(['hidden' => $isHidden()]) }}
        :flatpickr="@js($flatpickrOptions)"
        :js-flatpickr-options="{!! $jsFlatpickrOptions !!}"
        v-model="{{ $vueModel() }}"
        #default="inputScope"
>
    <div class="group block">
        <div class="flex items-center">
            @includeWhen($label, 'splade::form.label', ['label' => $label])
            @isset($afterLabel)
                <div>
                    {{ $afterLabel }}
                </div>
            @endisset
        </div>

        <div class="flex rounded-xl border border-stone-200 dark:border-stone-800 shadow-sm overflow-hidden bg-white dark:bg-stone-900 transition-all focus-within:ring-2 focus-within:ring-indigo-500/10 focus-within:border-indigo-500">
            @if($prepend)
                <span :class="{ 'opacity-50': inputScope.disabled && @json(!$alwaysEnablePrepend) }" class="inline-flex items-center px-4 bg-stone-50 dark:bg-stone-800 text-stone-500 dark:text-stone-400 border-r border-stone-200 dark:border-stone-800 text-sm">
                    {!! $prepend !!}
                </span>
            @endif

            <input {{ $attributes->except(['v-if', 'v-show', 'v-for', 'class', 'native'])->class([
                'block w-full border-0 focus:ring-0 bg-transparent px-3 py-2 sm:px-4 sm:py-3 text-sm outline-none transition-all placeholder:text-stone-400 dark:placeholder:text-stone-500',
                'min-w-0 flex-1' => $append || $prepend,
            ])->merge([
                'name' => $name,
                'type' => $type,
                'data-validation-key' => $validationKey(), 'autocomplete' => config('forms.field_autocomplete'),
            ])->when(!$flatpickrOptions, fn($attributes) => $attributes->merge([
                'v-model' => $vueModel(),
            ])) }}
            />

            @if($append)
                <span :class="{ 'opacity-50': inputScope.disabled && @json(!$alwaysEnableAppend) }" class="inline-flex items-center px-4 bg-stone-50 dark:bg-stone-800 text-stone-500 dark:text-stone-400 border-l border-stone-200 dark:border-stone-800 text-sm">
                    {!! $append !!}
                </span>
            @endif
        </div>
    </div>

    @include('splade::form.help', ['help' => $help])
    @includeWhen($showErrors, 'splade::form.error', ['name' => $validationKey()])
</SpladeInput>
@endif
