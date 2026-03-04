const API_BASE = "http://localhost:8000";

export async function fetchProjects() {
    const res = await fetch(`${API_BASE}/api/v1/projects`);
    return res.json();
}

export async function fetchTenders() {
    const res = await fetch(`${API_BASE}/api/v1/tenders`);
    return res.json();
}

export async function fetchKPIs() {
    const res = await fetch(`${API_BASE}/api/v1/kpis`);
    return res.json();
}

export async function fetchAgents() {
    const res = await fetch(`${API_BASE}/api/v1/agents/status`);
    return res.json();
}

export async function fetchConflicts() {
    const res = await fetch(`${API_BASE}/api/v1/conflicts`);
    return res.json();
}

export async function fetchApprovals() {
    const res = await fetch(`${API_BASE}/api/v1/approvals/pending`);
    return res.json();
}

export async function dispatchBriefings() {
    const res = await fetch(`${API_BASE}/api/v1/briefings/dispatch`, { method: "POST" });
    return res.json();
}

export async function orchestrateStrategy(prompt: string) {
    const res = await fetch(`${API_BASE}/api/v1/orchestrate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
    });
    return res.json();
}
