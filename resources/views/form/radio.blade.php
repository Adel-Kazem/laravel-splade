<div {{ $attributes->only(['v-if', 'v-show', 'class']) }}>
    <label class="flex items-center group cursor-pointer">
        <input {{ $attributes->except(['v-if', 'v-show', 'class'])->class(
            'w-5 h-5 rounded-full border-stone-200 dark:border-stone-800 text-indigo-600 focus:ring-2 focus:ring-indigo-500/10 transition-all cursor-pointer bg-white dark:bg-stone-900'
        )->merge([
            'name' => $name,
            'value' => $value,
            'type' => 'radio',
            'v-model' => $vueModel(),
            'data-validation-key' => $validationKey(),
        ]) }}
        />

        @if(trim($slot))
            <span class="ml-3 text-sm font-bold text-stone-600 dark:text-stone-400 group-hover:text-indigo-500 transition-colors uppercase tracking-wide">{{ $slot }}</span>
        @else
            <span class="ml-3 text-sm font-bold text-stone-600 dark:text-stone-400 group-hover:text-indigo-500 transition-colors uppercase tracking-wide">{{ $label }}</span>
        @endif
    </label>

    @includeWhen($help, 'splade::form.help', ['help' => $help])
    @includeWhen($showErrors, 'splade::form.error', ['name' => $validationKey()])
</div>


