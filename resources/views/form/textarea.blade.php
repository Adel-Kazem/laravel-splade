<SpladeTextarea
        {{ $attributes->only(['v-if', 'v-show', 'class']) }}
        :autosize="@js($attributes->has('autosize') ? (bool) $attributes->get('autosize') : $defaultAutosizeValue)"
        v-model="{{ $vueModel() }}"
>
    <div class="group block">
        @includeWhen($label, 'splade::form.label', ['label' => $label])

        <textarea {{ $attributes->except(['v-if', 'v-show', 'class', 'autosize'])->class(
            'w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl px-3 py-2 sm:px-4 sm:py-3 text-sm outline-none transition-all focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 placeholder:text-stone-400 dark:placeholder:text-stone-500 disabled:opacity-50 resize-none'
        )->merge([
            'name' => $name,
            'v-model' => $vueModel(),
            'data-validation-key' => $validationKey(), 'autocomplete' => config('forms.field_autocomplete'),
        ]) }}></textarea>
    </div>

    @includeWhen($help, 'splade::form.help', ['help' => $help])
    @includeWhen($showErrors, 'splade::form.error', ['name' => $validationKey()])
</SpladeTextarea>
