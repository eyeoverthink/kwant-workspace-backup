"""Pi's local creative direction for a brief and its editorial review."""
import json
import re
from urllib.request import Request, urlopen

MODEL = "llama3.2:latest"
STRATEGIES = ["host-led", "product-led"]
FRAMINGS = ["overview", "detail"]
SHOT = {
    "type": "object", "additionalProperties": False,
    "required": ["headline", "detail", "line"],
    "properties": {"headline": {"type": "string"}, "detail": {"type": "string"}, "line": {"type": "string"}},
}
DIRECTION_SCHEMA = {
    "type": "object", "additionalProperties": False,
    "required": ["strategy", "framing", "rationale", "script", "cta"],
    "properties": {
        "strategy": {"enum": STRATEGIES}, "framing": {"enum": FRAMINGS},
        "rationale": {"type": "string"}, "cta": {"type": "string"},
        "script": {"type": "array", "minItems": 3, "maxItems": 3, "items": SHOT},
    },
}
SYSTEM = (
    "You are Pi, a warm, concise commercial director. Make a product commercial from the supplied fictional brief. "
    "Choose host-led for a conversational problem opening or product-led to lead with the object. "
    "Choose overview for showing all parts in context or detail to emphasize the materials. "
    "In three shots introduce the product, demonstrate its parts, then invite the viewer. "
    "The middle headline contains the exact product name. Each headline and detail is a complete phrase, 2 to 8 words, under 48 characters. "
    "Each spoken line is a complete sentence of 8 to 13 words with final punctuation. "
    "Together mention cork, pens and cables. The last spoken line says design fair. Keep the exact brief CTA as the final action. "
    "Use the factual brief only. Do not invent pricing, dates, certifications or guarantees. Return JSON."
)


def polish(brief, model=MODEL):
    conversation = [{"role": "system", "content": SYSTEM}, {"role": "user", "content": json.dumps(brief)}]
    history = []
    for attempt_number in range(2):
        payload = {
            "model": model, "messages": conversation, "format": DIRECTION_SCHEMA, "stream": False,
            "options": {"num_ctx": 4096, "num_predict": 512, "temperature": .35, "seed": 92 + attempt_number},
        }
        req = Request("http://127.0.0.1:11434/api/chat", data=json.dumps(payload).encode(),
                      headers={"Content-Type": "application/json"}, method="POST")
        with urlopen(req, timeout=110) as response:
            attempt = json.loads(json.load(response)["message"]["content"])
        feedback = editorial_review(brief, attempt)
        history.append({"attempt": attempt_number + 1, "direction": attempt, "feedback": feedback})
        if not feedback:
            return attempt, history
        conversation += [
            {"role": "assistant", "content": json.dumps(attempt)},
            {"role": "user", "content": "Revise the full plan to fix each editorial finding. Retain accurate facts. "
             + "\n".join(f"- {issue}" for issue in feedback)},
        ]
    return None, history


def editorial_review(brief, plan):
    if not isinstance(plan, dict):
        return ["Return one JSON object using the specified schema."]
    feedback = []
    if plan.get("strategy") not in STRATEGIES or plan.get("framing") not in FRAMINGS:
        feedback.append("Select an available introduction and product framing.")
    reason = plan.get("rationale")
    if not isinstance(reason, str) or not 8 <= len(reason) <= 240:
        feedback.append("Explain the strategy in a short, concrete sentence tied to the audience.")
    if plan.get("cta") != brief["call_to_action"]:
        feedback.append(f"Use the client's exact closing action: {brief['call_to_action']}.")
    script = plan.get("script")
    if not isinstance(script, list) or len(script) != 3 or any(not isinstance(shot, dict) for shot in script):
        return feedback + ["Supply exactly three shots with headline, detail and spoken line."]
    for i, shot in enumerate(script, 1):
        for key in ("headline", "detail"):
            phrase = shot.get(key)
            if (not isinstance(phrase, str) or not 2 <= len(phrase.split()) <= 8 or len(phrase) > 48
                    or re.search(r"\b(a|and|or|with|the|for|of|to|by)\.?$", phrase, re.I)):
                feedback.append(f"Complete or shorten shot {i}'s {key} to a short, standalone phrase.")
        line = shot.get("line")
        if not isinstance(line, str) or not 8 <= len(line.split()) <= 13 or not re.search(r"[.!?]$", line) or len(line) > 105:
            feedback.append(f"Give shot {i} a complete spoken sentence of 8 to 13 words under 105 characters.")
    text = " ".join(str(shot.get("line", "")) for shot in script).casefold()
    if any(not re.search(term, text) for term in (r"\bcork\b", r"\bpens?\b", r"\bcables?\b")):
        feedback.append("The spoken copy should mention cork, pens and cables across the three lines.")
    if brief["product"].casefold() not in str(script[1].get("headline", "")).casefold():
        feedback.append(f"Use {brief['product']} in the middle shot's headline.")
    if "design fair" not in str(script[-1].get("line", "")).casefold():
        feedback.append("Speak the design-fair invitation in the closing line.")
    return feedback
