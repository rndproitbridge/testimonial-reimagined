/** Enquiry form. The thank-you message appears only after the server confirms delivery. */
export function startForm() {
  const form = document.querySelector<HTMLFormElement>("#know-more")!;
  const part = (id: string) => form.querySelector<HTMLElement>(id)!;
  const err = part("#km-err"), ok = part("#km-ok"), fields = part("#km-fields"), button = fields.querySelector("button")!;
  const input = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
  const fail = (text: string, field?: string) => { err.textContent = text; err.hidden = false; if (field) input(field).focus(); };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const v = { name: input("name").value.trim(), email: input("email").value.trim(), phone: input("phone").value.trim(), background: input("background").value, website: input("website").value };
    if (v.name.length < 2) return fail("Please enter your name.", "name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return fail("Please enter a valid email.", "email");
    if (v.phone.replace(/\D/g, "").length < 10) return fail("Please enter a valid 10-digit phone number.", "phone");
    err.hidden = true;
    button.disabled = true;
    try {
      const r = await fetch(form.action, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(v) });
      if (r.ok) { fields.hidden = true; ok.hidden = false; return; }
      const body = await r.json().catch(() => ({}));
      if (r.status === 422 || r.status === 429) return fail(body.error, body.field);
      throw new Error();
    } catch {
      fail("We could not send your request. Please try again, or use our contact page.");
    } finally {
      button.disabled = false;
    }
  });
  part("#km-again").onclick = () => { form.reset(); ok.hidden = true; fields.hidden = false; };
}
