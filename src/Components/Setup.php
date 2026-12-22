<?php

namespace ProtoneMedia\Splade\Components;

use Illuminate\View\Component;

class Setup extends Component
{
    public function __construct(
        public mixed $initial = [],
        public string $label = 'SpladeSetup',
    ) {}

    public function render()
    {
        return view('splade::functional.setup');
    }
}
