import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type",
  "Content-Type": "application/json",
};

const requiredEnv = (name: string) => {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Missing required secret: ${name}`);
  return value;
};

const jsonResponse = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: corsHeaders });

const normalize = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");

const stopWords = new Set([
  "para",
  "como",
  "esta",
  "este",
  "esto",
  "desde",
  "solo",
  "sobre",
  "quiero",
  "busco",
  "estoy",
  "interes",
]);

const tokenize = (value: string) =>
  normalize(value)
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 3 && !stopWords.has(word));

const htmlEntities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
};

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => htmlEntities[character]);

function rankProjects(
  projects: Array<{
    id: string;
    category: string | null;
    title: string | null;
    content: string | null;
    source_url: string | null;
    updated_at: string | null;
  }>,
  lead: { interest: string; details: string | null },
) {
  const query = `${lead.interest} ${lead.details || ""}`;
  const terms = new Set(tokenize(query));
  const normalizedQuery = normalize(query);
  if (/\b(alquiler|renta)\b/.test(normalizedQuery)) {
    ["alquiler", "renta", "residencial", "departamento"].forEach((term) =>
      terms.add(term)
    );
  }
  if (/\b(vivienda|casa|departamento)\b/.test(normalizedQuery)) {
    ["vivienda", "residencial", "departamento", "casa"].forEach((term) =>
      terms.add(term)
    );
  }
  if (/\b(comercial|oficina|local)\b/.test(normalizedQuery)) {
    ["comercial", "oficina", "local", "corporativo"].forEach((term) =>
      terms.add(term)
    );
  }
  if (/\b(pozo|desarrollo|construccion)\b/.test(normalizedQuery)) {
    ["pozo", "desarrollo", "construccion", "proyecto"].forEach((term) =>
      terms.add(term)
    );
  }

  return projects
    .map((project) => {
      const title = normalize(project.title || "");
      const category = normalize(project.category || "");
      const content = normalize(project.content || "");
      let score = 0;
      for (const term of terms) {
        if (title.includes(term)) score += 5;
        if (category.includes(term)) score += 4;
        if (content.includes(term)) score += 1;
      }
      return { project, score };
    })
    .filter((item) => item.score > 0)
    .sort((first, second) =>
      second.score - first.score ||
      (Date.parse(second.project.updated_at || "") || 0) -
        (Date.parse(first.project.updated_at || "") || 0)
    )
    .slice(0, 3)
    .map((item) => item.project);
}

function projectExcerpt(content: string | null) {
  const clean = (content || "").replace(/\s+/g, " ").trim();
  if (clean.length <= 650) return clean;
  return `${clean.slice(0, 647).trimEnd()}...`;
}

function buildEmail(
  lead: {
    full_name: string;
    email: string;
    interest: string;
    budget: string;
    timeline: string;
    details: string | null;
  },
  projects: Array<{
    category: string | null;
    title: string | null;
    content: string | null;
    source_url: string | null;
    updated_at: string | null;
  }>,
) {
  const greetingName = lead.full_name.trim().split(/\s+/)[0] || "cliente";
  const projectText = projects.length
    ? projects.map((project) => {
      const excerpt = projectExcerpt(project.content);
      const updated = project.updated_at
        ? `Información actualizada: ${
          new Intl.DateTimeFormat("es-PY", { dateStyle: "medium" }).format(
            new Date(project.updated_at),
          )
        }.`
        : "";
      const source = project.source_url &&
          /^https?:\/\//i.test(project.source_url)
        ? `Fuente: ${project.source_url}`
        : "";
      return [
        project.title || "Proyecto inmobiliario",
        project.category ? `Categoría: ${project.category}` : "",
        excerpt,
        updated,
        source,
      ].filter(Boolean).join("\n");
    }).join("\n\n")
    : "En este momento no encontramos una ficha de proyecto aprobada que coincida con tu consulta. Un asesor revisará opciones según tu presupuesto y plazo y te contactará.";

  const projectHtml = projects.length
    ? `<ul>${projects.map((project) => {
      const url = project.source_url &&
          /^https?:\/\//i.test(project.source_url)
        ? `<p><a href="${escapeHtml(project.source_url)}">Consultar fuente</a></p>`
        : "";
      const updated = project.updated_at
        ? `<p><small>Información actualizada: ${
          escapeHtml(
            new Intl.DateTimeFormat("es-PY", { dateStyle: "medium" }).format(
              new Date(project.updated_at),
            ),
          )
        }</small></p>`
        : "";
      return `<li><strong>${escapeHtml(project.title || "Proyecto inmobiliario")}</strong>${
        project.category
          ? `<p><small>${escapeHtml(project.category)}</small></p>`
          : ""
      }<p>${escapeHtml(projectExcerpt(project.content))}</p>${updated}${url}</li>`;
    }).join("")}</ul>`
    : `<p>${escapeHtml(projectText)}</p>`;

  const html = `<!doctype html><html lang="es"><body style="font-family:Arial,sans-serif;color:#24332b;line-height:1.6"><p>Hola ${escapeHtml(greetingName)}:</p><p>Gracias por contactar a Sur Capital. Recibimos tu consulta y revisamos la información de proyectos aprobada disponible.</p>${
    projects.length
      ? `<p><strong>Información que podría interesarte:</strong></p>${projectHtml}`
      : projectHtml
  }<p><strong>Tu interés:</strong> ${escapeHtml(lead.interest)}<br><strong>Presupuesto indicado:</strong> ${
    escapeHtml(lead.budget)
  }<br><strong>Plazo estimado:</strong> ${escapeHtml(lead.timeline)}</p><p>La disponibilidad, precios, condiciones y cualquier rendimiento deben confirmarse con el desarrollador y un asesor. La información de este correo no constituye una promesa de rentabilidad.</p><p>Un asesor de Sur Capital dará seguimiento a tu consulta.</p><p>Saludos,<br>Equipo Sur Capital</p></body></html>`;

  return { html };
}

function base64Url(value: Uint8Array) {
  let binary = "";
  for (let index = 0; index < value.length; index += 0x8000) {
    binary += String.fromCharCode(...value.subarray(index, index + 0x8000));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sendGmailMessage(
  to: string,
  html: string,
  sender: string,
) {
  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: requiredEnv("GMAIL_CLIENT_ID"),
      client_secret: requiredEnv("GMAIL_CLIENT_SECRET"),
      refresh_token: requiredEnv("GMAIL_REFRESH_TOKEN"),
      grant_type: "refresh_token",
    }),
  });
  if (!tokenResponse.ok) {
    throw new Error(`Gmail OAuth token request failed (${tokenResponse.status})`);
  }
  const tokenData = await tokenResponse.json();
  if (typeof tokenData.access_token !== "string") {
    throw new Error("Gmail OAuth response did not include an access token");
  }

  const message = [
    `From: Sur Capital <${sender}>`,
    `To: ${to}`,
    "Subject: Tu consulta inmobiliaria en Paraguay",
    "MIME-Version: 1.0",
    "Content-Type: text/html; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    btoa(String.fromCharCode(...new TextEncoder().encode(html))),
  ].join("\r\n");

  const sendResponse = await fetch(
    "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        raw: base64Url(new TextEncoder().encode(message)),
      }),
    },
  );
  if (!sendResponse.ok) {
    throw new Error(`Gmail message request failed (${sendResponse.status})`);
  }
}

Deno.serve(async (request) => {
  let claimedLeadId: string | null = null;
  let emailWasSent = false;
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (request.method !== "POST") {
    return jsonResponse(405, { error: "Method not allowed" });
  }

  try {
    const webhookSecret = requiredEnv("LEAD_WEBHOOK_SECRET");
    if (request.headers.get("authorization") !== `Bearer ${webhookSecret}`) {
      return jsonResponse(401, { error: "Unauthorized webhook" });
    }

    const payload = await request.json();
    if (
      payload.type !== "INSERT" || payload.table !== "leads" ||
      payload.schema !== "public" || !payload.record?.id
    ) {
      return jsonResponse(400, { error: "Expected a new public.leads record" });
    }

    const database = createClient(
      requiredEnv("SUPABASE_URL"),
      requiredEnv("SUPABASE_SERVICE_ROLE_KEY"),
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
    const leadId = payload.record.id;

    const { error: queueError } = await database
      .from("lead_email_outbox")
      .upsert(
        { lead_id: leadId, status: "pending", last_error: null },
        { onConflict: "lead_id", ignoreDuplicates: true },
      );
    if (queueError) {
      throw new Error(`Unable to queue email (${queueError.code || "database"})`);
    }

    const { data: claim, error: claimError } = await database
      .from("lead_email_outbox")
      .update({ status: "sending", last_error: null, updated_at: new Date().toISOString() })
      .eq("lead_id", leadId)
      .in("status", ["pending", "failed"])
      .select("lead_id")
      .maybeSingle();
    if (claimError) {
      throw new Error(`Unable to claim email job (${claimError.code || "database"})`);
    }
    if (!claim) {
      return jsonResponse(200, { status: "already_processed" });
    }
    claimedLeadId = leadId;

    const { data: lead, error: leadError } = await database
      .from("leads")
      .select("id, full_name, email, interest, budget, timeline, details, consent_at")
      .eq("id", leadId)
      .single();
    if (leadError || !lead) {
      await database.from("lead_email_outbox").update({
        status: "failed",
        last_error: "lead_lookup_failed",
        updated_at: new Date().toISOString(),
      }).eq("lead_id", leadId);
      throw new Error(`Unable to load submitted lead (${leadError?.code || "not_found"})`);
    }
    if (!lead.consent_at || !lead.email) {
      await database.from("lead_email_outbox").update({
        status: "failed",
        last_error: "missing_consent_or_email",
        updated_at: new Date().toISOString(),
      }).eq("lead_id", leadId);
      return jsonResponse(422, { error: "Consent and customer email are required" });
    }

    const { data: projects, error: projectError } = await database
      .from("base de datos proyectos paraguay")
      .select("id, category, title, content, source_url, updated_at")
      .eq("approved", true)
      .limit(200);
    if (projectError) {
      await database.from("lead_email_outbox").update({
        status: "failed",
        last_error: "approved_project_lookup_failed",
        updated_at: new Date().toISOString(),
      }).eq("lead_id", leadId);
      throw new Error(`Unable to load approved project knowledge (${projectError.code})`);
    }

    const recommendations = rankProjects(projects || [], lead);
    const email = buildEmail(lead, recommendations);
    const sender = requiredEnv("GMAIL_SENDER_EMAIL");
    await sendGmailMessage(
      lead.email,
      email.html,
      sender,
    );
    emailWasSent = true;

    const { error: sentError } = await database
      .from("lead_email_outbox")
      .update({
        status: "sent",
        sent_at: new Date().toISOString(),
        last_error: null,
        updated_at: new Date().toISOString(),
      })
      .eq("lead_id", leadId);
    if (sentError) {
      throw new Error(`Email sent but delivery status could not be saved (${sentError.code})`);
    }

    return jsonResponse(200, {
      status: "sent",
      recommendation_count: recommendations.length,
    });
  } catch (error) {
    if (claimedLeadId && !emailWasSent) {
      const database = createClient(
        requiredEnv("SUPABASE_URL"),
        requiredEnv("SUPABASE_SERVICE_ROLE_KEY"),
        { auth: { persistSession: false, autoRefreshToken: false } },
      );
      const { error: updateError } = await database
        .from("lead_email_outbox")
        .update({
          status: "failed",
          last_error: "email_processing_failed",
          updated_at: new Date().toISOString(),
        })
        .eq("lead_id", claimedLeadId)
        .eq("status", "sending");
      if (updateError) {
        console.error("Unable to mark response email as failed:", updateError.code);
      }
    }
    console.error("Lead response email failed:", error);
    return jsonResponse(500, { error: "Unable to send customer response" });
  }
});
