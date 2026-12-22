<?php

namespace ProtoneMedia\Splade\Commands;

use Laravel\Breeze\Console\InstallCommand;
use Symfony\Component\Process\Process;

class SpladeBreezeCommand extends InstallCommand
{
    public function __construct()
    {
        parent::__construct();

        $this->setName('splade:breeze');
    }

    protected function runCommands($commands)
    {
        if ($this->argument('stack') !== 'splade') {
            return parent::runCommands($commands);
        }

        // npm copies the package instead of linking it, so there is always one Vue
        file_put_contents(base_path('.npmrc'), "install-links=true\n", FILE_APPEND);

        static::updateNodePackages(fn ($packages) => [
            '@protonemedia/laravel-splade' => SpladeInstallCommand::NPM_SPEC,
            'axios' => $packages['axios'] ?? '^1.6.4',
        ] + $packages);

        Process::fromShellCommandline(
            'npm install --include=dev && npm run build',
            base_path()
        )
            ->setTimeout(null)
            ->mustRun(fn ($type, $line) => $this->output->write($line));
    }
}
