---
title: "What I learned building a tokenizer"
date: 2026-12-01
tags: ["malibu", "transformers", "pytorch", "python"]
summary: "Notes from Phase 1 of the Malibu series: why a minimal character-level tokenizer is the fastest way to verify data flow before touching attention."
series: "malibu"
---

Every language model starts before the neural network: turning raw text into integer token IDs and back again. For Phase 1 of the [Malibu: transformer from scratch](../../series/malibu/) series, keeping the tokenizer as simple as possible turned out to be the cleanest way to sanity-check the rest of the pipeline.

## Why start with character-level mappings?

Before worrying about Byte-Pair Encoding (BPE) merges or subword edge cases, a character-level vocabulary gives you a tiny, transparent mapping:

- Every unique character in the training corpus gets an integer ID (`stoi`: string-to-index).
- Decoding is just the exact inverse lookup (`itos`: index-to-string).
- Any round-trip failure (`decode(encode(text)) != text`) is immediately obvious.

```python
class CharTokenizer:
    def __init__(self, text: str) -> None:
        chars = sorted(set(text))
        self.stoi = {ch: idx for idx, ch in enumerate(chars)}
        self.itos = {idx: ch for idx, ch in enumerate(chars)}

    @property
    def vocab_size(self) -> int:
        return len(self.stoi)

    def encode(self, text: str) -> list[int]:
        return [self.stoi[ch] for ch in text]

    def decode(self, token_ids: list[int]) -> str:
        return "".join(self.itos[idx] for idx in token_ids)
```

## Key takeaways

1. **Deterministic vocabulary order matters.** Wrapping `set(text)` in `sorted(...)` guarantees the same token IDs every run. Without sorting, Python's hash randomization changes the mapping between runs and breaks saved checkpoints.
2. **Round-trip tests catch subtle assumptions early.** Writing a small `pytest` check for `decode(encode(sample)) == sample` takes five lines and catches encoding or unseen-character bugs before they turn into silent tensor mismatches.
3. **Small vocabularies keep early debugging fast.** A character vocabulary of ~65–100 tokens makes embedding tables, logits shapes, and cross-entropy loss (`ln(vocab_size)` at initialization) easy to check by hand.

Next up in the Malibu roadmap: Phase 2—token and positional embeddings in raw `torch.nn.Embedding`.
