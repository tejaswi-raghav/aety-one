# ÆTY ONE ↔ MERCY

**STATUS: SPECIFICATION ONLY.** Nothing in this document is implemented. No code in the MERCY repository was read or changed. Treat every line as a proposal for its owner to accept, change or reject.

## About MERCY
Role is defined in its own repository and is not restated here.

## Principles (shared by all LAB interfaces)
- Every venture stays independently operable. ÆTY ONE works with none of these connected, and none of them needs ÆTY ONE.
- No shared database. Exchange is by versioned JSON files or, later, explicit HTTPS endpoints that each side owns.
- No personal data crosses an interface without the person's explicit consent for that transfer.
- Concepts stay labelled as concepts in every receiving system (concept: true is mandatory in the envelope).
- This is a specification only. Nothing here is implemented, and no other repository has been read or changed.

## Envelope
All exchange uses `aety.lab.envelope/1`:

```json
{
  "schema": "aety.lab.envelope/1",
  "source": "aety-one",
  "kind": "<one of the kinds below>",
  "createdAt": "<ISO 8601>",
  "concept": true,
  "honesty": "Conceptual visualisation. Not manufactured. Materials are research candidates.",
  "payload": { }
}
```

## ÆTY ONE could provide
- CONCEPT_CARD: a look summary with the honesty fields attached

## ÆTY ONE could consume
- Nothing proposed until the venture’s owner states a need.

## Open questions for the owner
- What, if anything, should MERCY receive from a fashion concept?
- Does any person-linked data ever need to cross? Default answer: no.

## Transport
Not chosen. First step would be a versioned JSON file exported by one side and imported by the other. Endpoints come later, each owned by the side that serves it.
