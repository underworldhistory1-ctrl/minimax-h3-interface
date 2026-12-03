# MiniMax H3 Interface

**A self-hosted ComfyUI studio for MiniMax H3 video with native audio, Pika Flex Turbo acceleration, and Qwen Image 2.1 creation and editing.** Run it in your browser on a Windows or Linux NVIDIA machine or GPU server.

[Install](#get-started) · [Pika Flex Turbo](#pika-flex-turbo) · [H3 Studio MCP](#h3-studio-mcp-preview) · [Latest changes](#latest-changes) · [Project website](https://underworldhistory1-ctrl.github.io/minimax-h3-interface/) · [★ Star on GitHub](https://github.com/underworldhistory1-ctrl/minimax-h3-interface)

[![H3 Studio video workspace showing References mode, input cards and the video preview](site/workspace/video-studio.webp)](site/workspace/video-studio.webp)

Current Studio interface with example inputs. [See the Pika controls](site/workspace/pika-flex.webp) · [See the Qwen Image workspace](site/workspace/qwen-image.webp).

## Start with this tested Pika setup

| Control | Selection |
| --- | --- |
| **Render method** | **Original quality** |
| **H3 checkpoint family** | **Original H3** |
| **Pika Flex Turbo** | **8-step HD** for your input mode |
| **Sol-Attn Sparse Attention** | Enable when the runtime reports it available |
| **Generative refinement** | **Enable Refine** |

In the maintainers’ tested shots, enabling Refine cleared the visible shimmer and sharpened soft details. Refine adds another sampling pass, so review each take for changes in motion and appearance. [Full setup and compatibility](docs/PIKA_FLEX.md#tested-8-step-hd-setup).

For the maintainers’ recommended quality and render-time balance, start at **Near 720p (1280×704)** and use **Original H3**, **Original quality**, **Pika Flex Turbo 8-step HD**, and **Enable Refine**. [Near 720p setup](docs/PIKA_FLEX.md#near-720p-with-pika-and-refine).

## Watch results

| Hisoka production reel | Production reference shot |
| --- | --- |
| [![Hisoka production reel excerpt](site/workspace/hisoka-poster.webp)](https://underworldhistory1-ctrl.github.io/minimax-h3-interface/#examples) | [![Production reference shot](site/workspace/reference-shot-poster.webp)](https://underworldhistory1-ctrl.github.io/minimax-h3-interface/#reference-shot) |

[Watch both clips with audio](https://underworldhistory1-ctrl.github.io/minimax-h3-interface/#examples) · [See a complete storyboard and reference setup](docs/demo/superman/README.md).

## What you can create

| Workflow | What Studio connects |
| --- | --- |
| **Text to video** | MiniMax H3 video and native audio from a prompt |
| **Image to video** | Opening and closing frames with independent fit controls |
| **Reference to video** | Named images, video and audio, character groups, storyboards and timed guides on compatible runtimes |
| **Continue and refine** | Video extension from retained context and compatible latent refinement passes |
| **Qwen Image 2.1** | Text-to-image and image editing with up to ten references, per-image instructions and reusable Project Elements |
| **Project workflow** | Projects, scenes, shots, saved takes, Reuse and portable ZIP exports |

Studio builds the ComfyUI graph from your choices and checks for missing capabilities and incompatible combinations before submitting. [Workflow guide](docs/UX_FLOW.md) · [Reference controls](docs/REFERENCE_CONTROLS.md) · [Compatibility matrix](docs/COMPATIBILITY_MATRIX.md).

## Get started

Clone the repository outside ComfyUI’s `custom_nodes` directory. The launcher installs the extension, prepares the supported runtime and resumes model downloads. Use its read-only preflight to see missing files and bytes before installing. Model weights require substantial storage, RAM and VRAM.

**Linux**

```bash
git clone https://github.com/underworldhistory1-ctrl/minimax-h3-interface.git
cd minimax-h3-interface
bash launcher.sh --comfy-root /path/to/ComfyUI --models-root /path/to/models
```

**Windows**

```powershell
git clone https://github.com/underworldhistory1-ctrl/minimax-h3-interface.git
cd minimax-h3-interface
./launcher.ps1 -ComfyRoot C:/path/to/ComfyUI
```

Add `--preflight` on Linux or `-Preflight` on Windows to preview the installation. See the [installation guide](docs/INSTALL.md) for NVIDIA requirements, supported ComfyUI layouts and options.

Open `/extensions/h3_studio/index.html` on your ComfyUI server. Choose **Text**, **Frames** or **References** under **Create Video**, or open **Create Image** for Qwen. **Save scene** or **Generate** creates a scene when needed.

## Pika Flex Turbo

Open **Model & workflow → Pika Flex Turbo** in Create Video. The selector shows installed adapters that match the input mode. Choose **8-step HD**, **4-step Fast**, **4-step Lite**, or **2-step Draft** in References. Studio applies the matching sampling settings automatically.

Pika Flex Turbo runs locally as a LoRA on a compatible H3 checkpoint. New video scenes start with the 8-step HD preset when its matching adapter and sampler are available. Sol-Attn and Refine each turn on when supported. [Pika setup and supported combinations](docs/PIKA_FLEX.md) · [Pika Labs model card](https://huggingface.co/Pika-Labs/Pika-H3-Flex-Turbo-LoRA).

## H3 Studio MCP preview

H3 Studio MCP uses the Model Context Protocol to connect an MCP-capable assistant to a running Studio backend. From a configured client, you can check runtime readiness, open projects and references, prepare a take, and review its settings and ComfyUI graph before generation. Submission is a separate action that queues GPU work.

| Task | MCP tools |
| --- | --- |
| Inspect Studio and find a project | `h3_get_status`, `h3_list_projects`, `h3_get_project` |
| Prepare or submit a take | `h3_prepare_take`, `h3_submit_take` |
| Track a job and check the result | `h3_get_job`, `h3_wait_job`, `h3_check_quality` |

Try this in a client with the bridge configured:

> Check whether H3 Studio is ready. Open my project and prepare a take using its saved references. Show me the canvas, duration, and render settings. Wait for my approval before submitting.

The MCP bridge is a separately configured preview. The public Studio download and launcher contain the Studio interface and backend.

## Latest changes

**[Studio 2.18.1](https://github.com/underworldhistory1-ctrl/minimax-h3-interface/releases/tag/v2.18.1)** clarifies the Near 720p recommendation throughout Studio and the launcher. The 2.18 series adds the recommended Pika default, timed reference roles, Project Elements in Create Image, compatible Pika refinement and Extend workflows, and fixes for restoring older takes. [Changelog](CHANGELOG.md) · [Automated checks](https://github.com/underworldhistory1-ctrl/minimax-h3-interface/actions/workflows/verify.yml) · [Historical GPU evidence](docs/PRODUCTION_READINESS_2026_10_15.md).

## Documentation and community

[Documentation index](docs/README.md) · [Launcher and updates](docs/LAUNCHER.md) · [Installer provenance](docs/PROVENANCE_AND_INSTALLER.md) · [Report an issue](https://github.com/underworldhistory1-ctrl/minimax-h3-interface/issues/new) · [Share a workflow or ask a question](https://github.com/underworldhistory1-ctrl/minimax-h3-interface/discussions)

Built independently on [MiniMax H3](https://huggingface.co/MiniMaxAI/MiniMax-H3), [ComfyUI](https://github.com/Comfy-Org/ComfyUI) and the MIT-licensed [CharlesMod H3 Studio foundation](https://github.com/CharlesMod/h3-studio). Interface code uses the [MIT license](LICENSE). Models, external packs and demo media have their own terms.
