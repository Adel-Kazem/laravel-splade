<SpladeFile
    :form="form"
    :field="@js($formKey())"
    :multiple="@js($multiple)"
    :placeholder="@js($placeholder)"
    :filepond="@js($filepondOptions())"
    :js-filepond-options="{!! $jsFilepondOptions() !!}"
    :server="@js($server)"
    :preview="@js($preview)"
    :accept="@js($accept)"
    :existing-suffix="@js($existingSuffix)"
    :order-suffix="@js($orderSuffix)"
    :min-file-size="@js($minSize)"
    :max-file-size="@js($maxSize)"
    :min-image-width="@js($minWidth)"
    :max-image-width="@js($maxWidth)"
    :min-image-height="@js($minHeight)"
    :max-image-height="@js($maxHeight)"
    :min-image-resolution="@js($minResolution)"
    :max-image-resolution="@js($maxResolution)"
    v-on:start-uploading="form.$startUploading"
    v-on:stop-uploading="form.$stopUploading"
    :dusk="@js($attributes->get('dusk'))"
    {{ $attributes->only(['v-if', 'v-show', 'class']) }}
>
    <template #default="{!! $scope !!}">
        <div class="group block">
            @includeWhen($label, 'splade::form.label', ['label' => $label])

            @if($filepond)
                <div>
                    <input {{ $attributes->except(['v-if', 'v-show', 'class'])->merge([
                        'name' => $name,
                        'multiple' => $multiple,
                        'type' => 'file',
                        'data-validation-key' => $validationKey(),
                    ]) }}
                    />
                </div>
            @else
                <div class="relative border-2 border-dashed border-stone-200 dark:border-stone-800 rounded-2xl p-8 flex flex-col items-center justify-center bg-stone-50 dark:bg-stone-900/50 hover:border-indigo-500 dark:hover:border-indigo-400 transition-colors cursor-pointer group/file">
                    <div class="w-12 h-12 bg-white dark:bg-stone-800 rounded-xl flex items-center justify-center shadow-sm mb-4 group-hover/file:scale-110 transition-transform">
                        <span class="text-xl text-stone-600 dark:text-stone-400">↑</span>
                    </div>

                    <p class="text-[10px] font-bold uppercase tracking-widest text-stone-900 dark:text-stone-100">
                        @if(trim($slot))
                            {{ $slot }}
                        @else
                            {{ $placeholder }}
                        @endif
                    </p>

                    <input @change="file.handleFileInput" {{ $attributes->except(['v-if', 'v-show', 'class'])->class([
                        'absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:opacity-50'
                    ])->merge([
                        'name' => $name,
                        'multiple' => $multiple,
                        'type' => 'file',
                        'data-validation-key' => $validationKey(),
                    ]) }}
                        @if(count($accept) > 0)
                            accept="{{ implode(',', $accept) }}"
                        @endif
                    />
                </div>
            @endif

            @includeWhen($help, 'splade::form.help', ['help' => $help])
        </div>

        @if(!$filepond && $showFilename)
            <div class="mt-2 text-sm italic" v-if="file.filenames.length > 0">
                <p v-for="(filename, key) in file.filenames" v-bind:key="key" v-text="filename" />
            </div>
        @endif

        @includeWhen($showErrors, 'splade::form.error', ['name' => $validationKey()])
    </template>
</SpladeFile>