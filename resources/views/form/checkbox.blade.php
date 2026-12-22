@props([
    'name',
    'value' => 1,
    'falseValue' => 0,
    'label' => '',
    'help' => false,
    'showErrors' => true,
    'afterLabel' => ''
])

<div {{ $attributes->only(['v-if', 'v-show', 'class']) }}>
    <label class="inline-flex items-center cursor-pointer group">
        <div class="relative flex items-center justify-center">
            <input {{ $attributes->except(['v-if', 'v-show', 'class'])->class('peer appearance-none w-4 h-4 border border-stone-300 dark:border-stone-600 rounded-md bg-white dark:bg-stone-800 checked:bg-indigo-600 checked:border-indigo-600 dark:checked:bg-indigo-600 dark:checked:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all duration-200 shadow-sm hover:border-indigo-400 dark:hover:border-indigo-500 cursor-pointer')->merge([
                'name' => $name,
                'type' => 'checkbox',
                'v-model' => $vueModel(),
                'data-validation-key' => $validationKey(),
            ]) }} :true-value="((m, t) => (String(m) !== String(t) && [true, 'true', 1, '1'].includes(m) && [true, 'true', 1, '1'].includes(t)) ? m : t)({{ $vueModel() }}, {{ $value }})" :false-value="@js($falseValue)" />
            {{-- a model value of true / "true" / 1 / "1" counts as TICKED whatever the box's own value
                 (1 or true). Before, value=1 + model true showed an unticked box. Ticking/unticking still
                 posts the box's own value / false-value; an untouched box posts its model value as it did before. --}}

            <!-- SVG Checkmark (Invisible until peer is checked) -->
            <svg class="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
            </svg>
        </div>

        {{-- label span / afterLabel box only when they hold text. Empty ones (ml-3 + ml-2) added ~20px
             of dead space before a label written OUTSIDE the component. --}}
        @if(trim($slot))
            <span class="ml-3 text-sm font-medium text-stone-700 dark:text-stone-300 group-hover:text-stone-900 dark:group-hover:text-stone-100 transition-colors">{{ $slot }}</span>
        @elseif(trim((string) $label) !== '')
            <span class="ml-3 text-sm font-medium text-stone-700 dark:text-stone-300 group-hover:text-stone-900 dark:group-hover:text-stone-100 transition-colors">{{ $label }}</span>
        @endif

        @if(trim((string) $afterLabel) !== '')
            <div class="ml-2">
                {{ $afterLabel }}
            </div>
        @endif
    </label>

    @includeWhen($help, 'splade::form.help', ['help' => $help])
    @includeWhen($showErrors, 'splade::form.error', ['name' => $validationKey()])
</div>
