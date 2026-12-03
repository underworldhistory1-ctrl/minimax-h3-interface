# Start here — H3 Interface

One browser workspace for MiniMax H3 video with native audio and Qwen Image 2.1 creation/editing. H3 Studio is the workspace name; V2 is an older migration, not another installation to run alongside it.

## Install

Clone outside ComfyUI/custom_nodes:

```bash
git clone https://github.com/underworldhistory1-ctrl/minimax-h3-interface.git
cd minimax-h3-interface
bash launcher.sh --comfy-root /path/to/ComfyUI --models-root /path/to/models
```

Windows: use `./launcher.ps1 -ComfyRoot C:/path/to/ComfyUI`. See [installation](docs/INSTALL.md) and [launcher options](docs/LAUNCHER.md). Repeat launches resume downloads and reuse verified files. Weights are not bundled; an empty disk needs a substantial download. Run preflight to inspect missing bytes first.

Pinned core: ComfyUI 0.43.0. Native Comfy Kitchen INT8 attention is the default; PyTorch requires an explicit selection. The launcher checks the actual worker, interpreter and loaded backend. Initial NVIDIA setup requires a compatible CUDA 13 driver and native CUDA acceleration.

## Create

Open `/extensions/h3_studio/index.html`. The server root redirects to Studio; `/?view=nodes` opens the technical editor. Start in Production, attach inputs and generate. Save scene or Generate creates a workspace when needed. Refresh keeps the current tab. A fresh project tab starts with empty prompts and inputs and inherits that project’s latest completed generation controls; a new plain Studio page starts independently.

Original uses FL2VA for Text/Frames and Ref2VA for References. New scenes use the matching Pika 8-step HD adapter where available, with Sol-Attn and Refine selected on supported runtimes. Open **Model configuration → Pika Flex Turbo** to change the adapter. See the [recommended setups](docs/PIKA_FLEX.md#tested-8-step-hd-setup) and [compatibility](docs/COMPATIBILITY_MATRIX.md).

For the recommended quality and render-time balance, choose **Near 720p** in **Output & sampling** and use **Original quality + Pika Flex Turbo 8-step HD + Refine**. [Near 720p setup](docs/PIKA_FLEX.md#near-720p-with-pika-and-refine).

The launcher prepares the pinned Matlow packs by default. Dials are connected to Studio. MAINodes provides separate MotionLab and Contact Sheet tools.

## Update and verify

The launcher follows official main by default, preserves local edits and waits for accepted work, preparation and exports before changing runtime. Never restart an active render. The Updates panel installs supported code changes; environment changes require the full launcher and installed code requires a restart.

Run `python deploy/verify_h3_server.py --url COMFY_URL` for read-only checks. See the [changelog](CHANGELOG.md) and [CI runs](https://github.com/underworldhistory1-ctrl/minimax-h3-interface/actions/workflows/verify.yml) for current changes and checks.

Back up projects, input/output and continuation contexts before important updates. Completed sampler latents support tracked decode recovery, not mid-sampling resume. [Upgrade](docs/V2_UPGRADE.md) · [Documentation](docs/README.md) · [Changelog](CHANGELOG.md).
