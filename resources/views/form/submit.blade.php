@props([
    'label' => 'Submit',
    'type' => 'primary',
    'size' => 'default',
    'fullWidth' => false,
    'id' => null,
    'name' => null,
    'value' => null,
    'spinner' => true,
])

@php
    $buttonClasses = '';
    $sizeClasses = '';

    // Determine button size classes
    switch ($size) {
        case 'large':
            $sizeClasses = 'px-8 py-4 text-sm';
            break;
        case 'medium':
            $sizeClasses = 'px-6 py-3 text-xs';
            break;
        case 'compact':
        default:
            // Changed default to be much more compact (px-4 py-2)
            $sizeClasses = 'px-4 py-2 text-xs';
            break;
    }

    // Determine button type classes
    switch ($type) {
        case 'primary':
            $buttonClasses = 'bg-indigo-600 text-white rounded-2xl font-semibold shadow-xl shadow-indigo-500/20 hover:brightness-110 transition-all active:scale-[0.98]';
            break;
        case 'icon':
            $buttonClasses = 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-white rounded-2xl font-semibold shadow-sm hover:bg-stone-50 dark:hover:bg-stone-800 transition-all active:scale-[0.98] flex items-center gap-2';
            break;
        case 'white':
            $buttonClasses = 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-white rounded-2xl font-semibold shadow-sm hover:bg-stone-50 dark:hover:bg-stone-800 transition-all active:scale-[0.98]';
            break;
        case 'danger':
            $buttonClasses = 'bg-red-600 text-white rounded-2xl font-semibold shadow-xl shadow-red-500/20 hover:brightness-110 transition-all active:scale-[0.98]';
            break;
        default:
            $buttonClasses = 'bg-indigo-600 text-white rounded-2xl font-semibold shadow-xl shadow-indigo-500/20 hover:brightness-110 transition-all active:scale-[0.98]';
            break;
    }

    // Combine type and size classes
    $buttonClasses .= ' ' . $sizeClasses;

    // Add full width class if needed
    if ($fullWidth) {
        $buttonClasses .= ' w-full';
    }

    // Merge custom classes with the component's classes
    $mergedClasses = $attributes->get('class') ? $buttonClasses . ' ' . $attributes->get('class') : $buttonClasses;
@endphp

<div @class($wrapperClass)>
    <button id="{{ $id }}" class="{{ $mergedClasses }}" {{ $attributes->except('class')->merge([
    ])->when($name, fn($attr) => $attr->merge(['name' => $name, 'value' => $value])) }}>
        @if(trim($slot))
            {{ $slot }}
        @else
            <div class="flex flex-row items-center justify-center">
                <svg
                        v-if="@js($spinner) && form.processing"
                        class="animate-spin mr-3 h-4 @if($type === 'white') text-gray-700 @else text-white @endif" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                >
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>

                <span :class="{ 'opacity-50': form.processing || form.$uploading }">
                    {{ $label }}
                </span>
            </div>
        @endif
    </button>
</div>
