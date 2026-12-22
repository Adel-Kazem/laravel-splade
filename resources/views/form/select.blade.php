<SpladeSelect
        {{ $attributes->only(['v-if', 'v-show', 'class']) }}
        :choices="@js($choicesOptions())"
        :js-choices-options="{!! $jsChoicesOptions() !!}"
        :multiple="@js($multiple)"
        :placeholder="@js($placeholderOption()?->toArray() ?: false)"
        v-model="{{ $vueModel() }}"
        :dusk="@js($attributes->get('dusk'))"
        :remote-url="{!! $remoteUrl ?: 'null' !!}"
        :remote-root="@js($remoteRoot ?: null)"
        :option-value="@js($optionValue)"
        :option-label="@js($optionLabel)"
        :lang="@js($optionLabel)"
        :select-first-remote-option="@js($selectFirstRemoteOption)"
        :reset-on-new-remote-url="@js($resetOnNewRemoteUrl)"
>
    <template #default="{!! $scope !!}">
        <label class="group block" v-bind:class="{ 'pointer-events-none': select.loading }">
            <div class="flex items-center mb-1">
                @includeWhen($label, 'splade::form.label', ['label' => $label])
                @isset($afterLabel)
                    <div class="ml-2">
                        {{ $afterLabel }}
                    </div>
                @endisset
            </div>

            <div class="relative">
                <div v-bind:class="{ 'opacity-50': select.loading }">
                    <select {{ $attributes->except(['v-if', 'v-show', 'class'])->class([
                            'w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl px-3 py-2 sm:px-4 sm:py-3 text-sm outline-none cursor-pointer transition-all focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 appearance-none',
                        ])->merge([
                        'multiple' => $multiple,
                        'name' => $name,
                        'v-model' => $choicesOptions() ? null : $vueModel(),
                        'data-validation-key' => $validationKey(), 'autocomplete' => config('forms.field_autocomplete'),
                    ]) }} >
                        @if(trim($slot))
                            {{ $slot }}
                        @else
                            @foreach($options() as $selectChild)
                                @include('splade::form.select-child', ['selectChild' => $selectChild])
                            @endforeach
                        @endif
                    </select>

                    <!-- Custom Dropdown Arrow -->
                    <div class="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-stone-400 group-hover:text-stone-500 transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>

                <!-- Loading State Overlay -->
                <div class="absolute inset-0 w-full h-full" v-if="select.loading">
                    <div class="flex items-center justify-center w-full h-full">
                        <svg class="animate-spin h-5 w-5 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                    </div>
                </div>
            </div>
        </label>

        @includeWhen($help, 'splade::form.help', ['help' => $help])
        @includeWhen($showErrors, 'splade::form.error', ['name' => $validationKey()])
    </template>
</SpladeSelect>
