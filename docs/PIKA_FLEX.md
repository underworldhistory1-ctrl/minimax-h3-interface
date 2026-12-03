# Pika Flex Turbo

Source: https://huggingface.co/Pika-Labs/Pika-H3-Flex-Turbo-LoRA
Pinned revision: dcacd93a50f714ba1cd61c7ca2cc5f65e9a1ec60.

The standard launcher prepares seven adapters (four full 4-step/8-step HD files, two 4-step Lite rank-32 files and one Ref2VA-only 2-step Draft). The combined download is 20,181,935,784 bytes. The launcher resumes downloads and reuses verified files. New video scenes start with 8-step HD when the matching adapter and sampler are available. The Original native baseline is used when they are unavailable. Saved setups keep their own settings.

In **Create Video**, open **Model & workflow → Pika Flex Turbo**. Use Original H3 for Text or Frames (FL2VA) and References (Ref2VA). References also supports the exact installed Singularity v2 pruned INT8 checkpoint. The selector applies the adapter's step count, Euler/simple, CFG 1, denoise 1, strength 1, audio shift 3 and video shift 6 (FL2VA) or 12 (Ref2VA). The launcher prepares missing matching adapters. Lite uses rank compression and takes approximately 310 MB per file. Switching input families retains Lite when the matching adapter is installed. Draft is exclusive to References.

[![Model & workflow panel showing the Pika Flex Turbo 8-step HD References selection](../site/workspace/pika-flex.webp)](../site/workspace/pika-flex.webp)

A compatible setup can use latent refinement or **Extend**. Extend fits the canvas to the source and disables refinement and source-soundtrack reuse. ControlNet and audio enhancement are incompatible with Pika. One Pika variant can be combined with supported secondary LoRAs, such as Combat V2 or the compatible Anime → Realism adapter. Studio checks the exact combination before generation. See the [compatibility matrix](COMPATIBILITY_MATRIX.md) and [changelog](../CHANGELOG.md).

## Tested 8-step HD setup

1. In **Render setup → Output & sampling**, select **Original quality** as the render method.
2. In **Model configuration**, select **Original H3** and the matching **Pika Flex Turbo · 8-step HD**.
3. Expand **Sol-Attn Sparse Attention** and enable it when the server reports it available. It requires ComfyUI's BlockSparseAttention node and compatible Comfy Kitchen CUDA support.
4. Open **Generative refinement** and select **Enable Refine**. Refine and Extend are separate workflows.

In the maintainers’ tested shots, Refine cleared visible shimmer and sharpened soft details with this setup. The extra sampling pass can change motion and appearance. [Watch the production examples](https://underworldhistory1-ctrl.github.io/minimax-h3-interface/#examples).

## Near 720p with Pika and Refine

For a practical balance of quality and render time, the maintainers recommend:

1. In **Output & sampling**, choose **Near 720p (1280×704)** for landscape or **Vertical 720p (704×1280)** for portrait.
2. Use the **Original H3** checkpoint family and **Original quality** render method.
3. Select the matching **Pika Flex Turbo · 8-step HD** variant and select **Enable Refine**. Sol-Attn remains available on compatible servers.

The 720p-class canvas specifies the first pass. Refine adds its own latent upscale and sampling pass. [Canvas and refinement behavior](RESOLUTION_AND_SAME_TAKE.md).

2-step Draft targets fast framing/motion iteration; 4-step targets speed; 8-step HD targets detail and can better preserve audio. Fewer steps may reduce motion, fine detail or audio quality; this does not guarantee the same result as Original. No trigger word is required. The publisher combines Pika Flex style/motion with LightX2V distillation; do not stack another Turbo adapter.

RTX 5090 operation depends on resolution, duration, offloading and remaining VRAM. The publisher benchmarked H200/A100 at 848x480 and 121 frames; those timings are not a 5090 or 1080p/15s guarantee. The dated [5 November audit](PIKA_AUDIT_2026_11_05.md) records existing 8-step Ref2VA outputs on the inspected rental. Other variants and combinations still need their own GPU validation.

The model derivative uses the MiniMax H3 Community License Agreement, separately from this project's source license. Credits: MiniMax, Pika/Mellis, LightX2V and the adapter publisher.

Studio applies required Pika settings automatically and preserves supported Dial steering. Reference video soundtracks and standalone audio use independent budgets. See the [selection policy](MATLOW_AND_SELECTIONS.md).

## Local Turbo versus official Flex

The installed 2/4/8-step files are fused Turbo LoRAs. Their publisher explicitly uses ordinary H3 nodes and `LoraLoaderModelOnly`; no Pika-specific node pack is required for this route. The separate [official Flex package](https://github.com/Pika-Labs/Pika-H3-Flex) publishes two adapters and a six-evaluation inference schedule. Those weights, numeric policies and schedule are not interchangeable with this integration. Studio does not claim to run the separate official package.

References retain card order within each media type. Images map to `<Picture N>`; subject definitions link identities to those pictures. Videos map to `<Video N>`, their enabled soundtracks consume `<Audio N>` before standalone audio. Storyboards and spatial plans remain reference images unless an explicit temporal guide is separately selected. Role labels are semantic instructions, not isolated model channels or hard preservation masks.

The UI identifies the active Turbo tier and family in the render summary and saved-video settings, reports automatically disabled conflicting selections, and hides the generic full-sampling recommendation while Pika is active. Long compiled prompts get a visible advisory above the official package's 8,000-character limit. The local Turbo route has separate tokenizer limits; Studio does not truncate or reject an otherwise valid local prompt solely for exceeding that published package limit. Review the compiled prompt to resolve conflicting retention and appearance instructions.

## Singularity v2 selection

The installed v2 pruned INT8 checkpoint is preferred when switching into Singularity. An explicitly restored checkpoint is retained. Resolving the installed checkpoint before applying compatibility policy prevents a valid Pika selection from being removed during a profile transition. Other Singularity checkpoints remain gated by the existing compatibility policy.

The dedicated Turbo selector lists installed variants for the current input mode, ordered HD, full 4-step, Lite, then References-only Draft. Turning it off restores ordinary sampling through the same managed adapter handler. Conflicts remain visible in the selection notice; this is deterministic local workflow coordination.

The [Singularity publisher](https://huggingface.co/WarmBloodAban/Minimax-h3_Singularity) recommends focused prompts around 5,000 characters or less and the full 4-step Ref2VA Turbo adapter. The UI displays an advisory above that length without truncating the prompt. This is guidance, not a minimum or a certified quality limit. Native structured prompts also surface a warning when they bypass reference card roles, panel ordering and instructions.

No additional node package or second LightX2V adapter is needed for this native Turbo route. The installed 4-step fused adapter already includes that acceleration. New Singularity v2 GPU validation is still pending; the latest browser check preserved ongoing user renders rather than replacing them with a benchmark.
