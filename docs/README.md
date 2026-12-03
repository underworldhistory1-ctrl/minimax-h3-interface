# H3 Interface documentation

Current release **2.18.0**. The main [README](../README.md) introduces Studio. The
[changelog](../CHANGELOG.md) lists recent changes. The launcher follows `main` by default.

| Task | Guide |
| --- | --- |
| Review source origin and installer permissions | [Provenance and installer](PROVENANCE_AND_INSTALLER.md) |
| Group characters, preview trims and retain original images | [Reference controls](REFERENCE_CONTROLS.md) |
| Automatic selection rules and Matlow Dials | [2.8 behavior and setup](MATLOW_AND_SELECTIONS.md) |
| Install on Windows or NVIDIA Linux | [Installation](INSTALL.md) |
| Update, reuse weights or inspect readiness | [Automatic launcher](LAUNCHER.md) |
| Investigate slow sampling without changing attention | [Performance diagnosis](PERFORMANCE_DIAGNOSIS.md) |
| Understand learned estimates and each measured setup | [Measured timings](MEASURED_TIMINGS.md) |
| Understand model and method names | [Compatibility matrix](COMPATIBILITY_MATRIX.md) |
| Select a local Pika accelerator | [Pika Flex Turbo](PIKA_FLEX.md) |
| Direct Qwen references, edit tasks and optional Turbo | [Qwen reference workspace](QWEN_REFERENCE_WORKSPACE.md) |
| Learn the video/image workflow | [Studio workflow](UX_FLOW.md) · [Graph contract](GRAPH_MAP.md) |
| Save projects, assets and takes | [Projects](PROJECT_WORKSPACE.md) · [Organization and Reuse](ORGANIZATION_AND_REUSE.md) |
| Recover after a worker restart | [Render recovery](RENDER_RECOVERY.md) · [Tracked decode recovery](DECODE_RECOVERY.md) |
| Upgrade an older V2 install or roll back | [Upgrade guide](V2_UPGRADE.md) |
| Check what was verified | [CI by commit](https://github.com/underworldhistory1-ctrl/minimax-h3-interface/actions/workflows/verify.yml) · [2.17 release audit](RELEASE_2_17.md) · [Historical GPU audit](PRODUCTION_READINESS_2026_10_15.md) |
| Shared GPU and optional image adapter | [Operations](OPERATIONS.md) |
| Provider-specific deployment | [OpenBayes](OPENBAYES.md) · [Legacy Salad image](../deploy/SALAD_DEPLOYMENT.md) |
| Review the published example | [Superman reference walkthrough](demo/superman/README.md) |

Dated reports and older version headings describe the checks performed at that
time. Consult current release notes before treating an old limitation or test count
as the current status. Screenshots and public demos are examples, not a promise
of quality for every prompt or adapter combination.

[Upstream audit, motion tools and local orchestration](UPSTREAM_AND_ORCHESTRATION.md) distinguishes shipped features from proposed agents and external research candidates.
