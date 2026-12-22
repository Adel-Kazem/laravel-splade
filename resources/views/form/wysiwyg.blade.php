<SpladeJoditEditor
    {{ $attributes->only(['v-if', 'v-show', 'class']) }}
    :options="@js($joditOptions())"
    :js-options="{!! $jsJoditOptions() !!}"
    v-model="{{ $vueModel() }}"
    :dusk="@js($attributes->get('dusk'))"
>
    <div class="group block">
        @includeWhen($label, 'splade::form.label', ['label' => $label])

        <textarea {{ $attributes->except(['v-if', 'v-show', 'class'])->class(
            'block w-full rounded-xl border-stone-200 dark:border-stone-800 shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-500/10 transition-all disabled:opacity-50'
        )->merge([
            'name' => $name,
            'v-model' => $vueModel(),
            'data-validation-key' => $validationKey(),
        ]) }}></textarea>
    </div>

    @includeWhen($help, 'splade::form.help', ['help' => $help])
    @includeWhen($showErrors, 'splade::form.error', ['name' => $validationKey()])
</SpladeJoditEditor>
