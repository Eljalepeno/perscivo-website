# Perscivo — Trial, Upgrade & Billing Copy Spec

This is a copy/UX spec for the **in-app** trial, upgrade, and billing screens —
these live in the Perscivo product app (Lovable/TanStack), not in this
marketing website repo, so nothing here is wired to code. Hand this directly
to whoever builds those screens; every string below is ready to paste in.

Business model this spec assumes (confirmed, non-negotiable):
**24-hour free trial → card required at signup → $39/month → auto-renews
unless canceled before the trial ends.**

---

## 1. Why bounded-but-complete, not feature-crippled

The trial isn't a limited-feature demo — it's the full product, capped by
*quantity* per feature instead of *capability*. A user who completes one real
Decision Brief has felt the actual "aha" moment (evidence → pattern →
confidence → answer); a user blocked from ever seeing a full brief hasn't.
Capability caps teach someone what Perscivo *would* do. Quantity caps let
them experience what it *does* do, then ask for more of it.

| Feature | Trial limit |
|---|---|
| Profile Intelligence | 1 complete analysis |
| Conversation Intelligence | 1 complete analysis |
| Photo Ranking | 1 complete session |
| Message Assistant | Up to 3 generations |
| Decision Brief | 1 complete brief |

All limits ship with full explanations, full confidence scoring, and the
full recommendation engine — nothing about the *output* is reduced, only the
*count*.

---

## 2. Onboarding — what the user needs to understand, in order

Show this as a single short screen (or a 2-step modal) right after signup,
before any card entry. Four things, in this order — don't reorder, each one
answers the objection the last one raised:

1. **What you get** — "24 hours of full access: one Profile analysis, one
   Conversation analysis, one Photo Ranking session, up to 3 Message
   Assistant replies, and one complete Decision Brief."
2. **When billing starts** — "Your trial starts today. If you don't cancel,
   your card is charged $39 in 24 hours, and every month after that."
3. **How to cancel** — "Cancel anytime before the trial ends, right from
   Settings → Subscription. One tap, no call, no email required."
4. **What happens after** — "If you cancel, you keep read access to
   anything you've already generated — you just can't run new analyses."

### Card entry screen copy
- Headline: **"Start your 24-hour trial."**
- Subhead: **"Full access, starting now. First charge in 24 hours unless
  you cancel."**
- Below the card field: *"$39/month after your trial. Cancel anytime before
  it ends — one tap in Settings."*
- Button: **"Start Trial"** (not "Subscribe," not "Continue" — name the
  action honestly)
- Fine print under the button: *"By starting your trial, you agree to be
  charged $39/month starting [date], unless you cancel first."* — insert the
  actual computed date, not a relative phrase. Specific dates build more
  trust than "in 24 hours" repeated a second time.

---

## 3. Upgrade flow — when a trial limit is reached

**Never** show "Feature Locked," a padlock icon, or a grayed-out button with
no explanation. The user just got value — the next thing they see should
feel like a continuation, not a wall.

### Generic pattern (any feature)
> **You've experienced what Perscivo can do.**
> Continue making better relationship decisions with unlimited Decision
> Intelligence.
>
> [Continue for $39/month] [Not right now]

### Per-feature variants
Use the specific feature name in the first line — it proves the system
knows exactly what they just did, which reads as attentive, not generic.

- **Profile Intelligence limit reached:**
  "You've seen what Profile Intelligence finds. Unlock unlimited profile
  analyses — and everything else — for $39/month."
- **Conversation Intelligence limit reached:**
  "You've seen the pattern in one conversation. Unlimited Conversation
  Intelligence is one tap away."
- **Photo Ranking limit reached:**
  "You've seen how Photo Ranking reasons through a set. Run it on every set
  with unlimited access."
- **Message Assistant (3 generations used):**
  "You've used your 3 trial replies. Keep drafting with unlimited Message
  Assistant."
- **Decision Brief limit reached:**
  "You've seen a complete Decision Brief. This is the moment Perscivo is
  actually built for — don't stop here."

### Always include, on every upgrade screen
- The price, stated plainly: **"$39/month, cancel anytime."**
- A visible, real dismiss option (**"Not right now"**, not hidden as a tiny
  "x" or requiring a second confirmation to close) — a dismissible upgrade
  prompt reads as confident, not desperate.
- If within the Founding Member launch window: the Founding Member badge
  (see §5), so the upgrade moment carries urgency that's true, not
  manufactured.

### What NOT to do
- No countdown timers.
- No "Only X spots left."
- No disabling the close button or making it require a second tap to skip.
- No showing the upgrade prompt mid-task (e.g., interrupting a
  half-finished Conversation Intelligence read) — show it only once a
  result has fully rendered, so the value lands before the ask does.

---

## 4. Billing screen copy

Clean, minimal, one screen, no separate "review" step for something this
simple.

- **Title:** "Start Your 24-Hour Trial"
- **Line 1:** "Full access to Perscivo — every feature, real analyses, no
  limited demo."
- **Line 2 (Founding Member, if active):** "Founding Member pricing: $39/month,
  locked in for as long as you stay subscribed."
- **Line 3:** "Trial ends [date, auto-computed]. Your card is charged $39
  automatically unless you cancel before then."
- **Line 4, smaller/muted:** "Cancel anytime, in one tap, from Settings →
  Subscription. No phone call, no retention flow."
- **Button:** "Start Trial"
- **Trust row beneath the button** (small icons + one line each, no
  paragraph):
  - 🔒 "Your evidence is private — never shared with other users."
  - 📊 "Every recommendation shows its reasoning. No black-box scores."
  - ✕ "No hidden fees. $39/month, that's the whole price."
  - ⟲ "Cancel in one tap — no calls, no emails."

Keep the whole screen short enough to read in under 10 seconds — if it
needs scrolling on a phone, it's too long.

---

## 5. Founding Member program

**Mechanic:** Anyone who subscribes during the launch window keeps $39/month
for as long as their subscription stays active without a lapse — even after
the standard price rises for new subscribers later. No enrollment step, no
code to enter — it applies automatically to anyone who converts during the
window.

**Positioning rule:** this is a *price-lock benefit*, not a discount. Never
show a struck-through "was $X" price — there's only ever been one price.
The exclusivity is in being early, not in paying less than someone else pays
today.

**Where it shows up (website, already implemented in this repo):**
- Pricing section: a small badge above the price + one supporting line.
- Sign In page: one line in the trial summary block.
- FAQ: dedicated question.
- Terms: a clause defining exactly what preserves the lock (continuous,
  non-lapsed subscription).

**In-app, still to build:**
- Billing screen line (§4).
- Upgrade-flow badge when a trial limit prompt fires during the launch
  window.
- Settings → Subscription: a persistent small label ("Founding Member
  pricing") next to the price, so it stays visible for the life of the
  subscription, not just at signup.

**No countdown timer, ever** — if the launch window needs a visible end
date, state it as a plain date ("through [date]"), not a ticking clock.

---

## 6. Trust checklist — every subscription-adjacent screen

Before shipping any screen in this flow, it should pass all five:

- [ ] States the price in plain numbers, not "starting at" or a range.
- [ ] States when the card is charged, not just "after your trial."
- [ ] States how to cancel, in the same breath as stating the price.
- [ ] No dark pattern: no disguised close button, no forced continue, no
      countdown, no fake scarcity.
- [ ] Reads the same whether the person converts or dismisses it — the copy
      shouldn't get pushier on a second view.
