<span class="text-[9px] font-bold text-stone-400 uppercase tracking-widest block mb-1.5 sm:mb-2 group-focus-within:text-indigo-500 transition-colors">
    {!! $label !!}
        @if($attributes->has('required') || $attributes->has('data-required'))
                <span aria-hidden="true" class="text-red-600" title="{{ __('This field is required') }}">*</span>
        @endif
</span>
