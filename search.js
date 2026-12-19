const docs = [
  { title: "Overview", description: "Guide map and how the pieces fit together.", href: "index.html", keywords: "documentation home components architecture" },
  { title: "Quickstart", description: "Run Rivergate locally, complete browser setup and store your first secret.", href: "quickstart.html", keywords: "install local development compose dashboard api setup wizard super admin onboarding OIDC" },
  { title: "Core concepts", description: "Organizations, projects, environments, identity and authorization.", href: "concepts.html", keywords: "tenancy hierarchy anubis horus osiris secrets versions tenant isolation" },
  { title: "Authentication", description: "Browser setup, local Super Admin, OIDC identity mapping, account-creation policy, sessions and recovery.", href: "authentication.html", keywords: "oidc keycloak login sso csrf session token setup onboarding bootstrap recovery password identity invite-only approved domains account creation" },
  { title: "Secrets and access", description: "Secret lifecycle, versions, rollback, roles, scoped policies and machine principals.", href: "secrets.html", keywords: "rbac roles policy permissions owner admin developer secret_reader auditor rollback version" },
  { title: "Keys and encryption", description: "Envelope encryption, key hierarchy and root-key custody.", href: "keys.html", keywords: "aes gcm kek dek root key encryption kms wrap" },
  { title: "Rotation and credentials", description: "Key rotation, DEK re-encryption, external KMS rotation, replacement schedules and dynamic credentials.", href: "rotation.html", keywords: "rotate rewrap lease dynamic postgres redis mongodb mysql idempotency schedule root key organization project AWS GCP Azure KMS" },
  { title: "Audit log", description: "Hash-chained audit records, signed checkpoints and fail-closed reads.", href: "audit.html", keywords: "audit checkpoint hash chain ed25519 events logging compliance" },
  { title: "REST API", description: "Authentication, errors, pagination, tokens and route reference.", href: "api.html", keywords: "openapi http rest routes endpoint bearer token csrf errors pagination" },
  { title: "Command line", description: "Install and use the rivergate CLI.", href: "cli.html", keywords: "terminal cli rivergate auth login secret get request scripts" },
  { title: "SDKs", description: "Official Go, Java, Python, Rust and TypeScript clients for RiverGate.", href: "sdk.html", keywords: "sdk client java python rust typescript golang go workload identity secrets kms horus pki" },
  { title: "Infrastructure as code", description: "Manage RiverGate organizations, projects, secrets, KMS and HORUS PKI with Terraform and Pulumi.", href: "iac.html", keywords: "terraform pulumi provider resource data source infrastructure as code kms certificate authority" },
  { title: "Kubernetes Operator", description: "Workload identity, secret delivery, HORUS certificate automation, discovery and RBAC.", href: "kubernetes.html", keywords: "operator helm crd workload serviceaccount secret sync certificate discovery TLS k8s rbac" },
  { title: "Deployment", description: "Compose, Helm, configuration reference, scaling and upgrades.", href: "deployment.html", keywords: "docker compose helm postgres redis deploy config environment variables tls ingress upgrade" },
  { title: "HORUS PKI", description: "Protected CA signing, rollover and compromise recovery, certificates, ACME, EST and Kubernetes automation.", href: "horus.html", keywords: "horus pki certificate authority ca csr x509 issuance renew revoke crl ocsp acme cloudflare route53 azure google DNS EST PKCS11 ML-DSA Kubernetes" },
  { title: "OSIRIS observability", description: "Organization operations, spans, inventory graphs, rollups, alerts, incidents and notifications.", href: "observability.html", keywords: "osiris native events spans traces correlation operations inventory graph analytics rollups prometheus metrics logs health alerts incidents notifications KMS HSM tenant organization" },
  { title: "Platform backup and recovery", description: "Encrypted database/config backups, integrity verification, restore workflows and key custody.", href: "recovery.html", keywords: "platform backup restore disaster recovery key loss compromise rpo rto encrypted manifest" },
  { title: "Security model", description: "Threats, controls, secure handling and operator responsibilities.", href: "security.html", keywords: "security threat model controls incident response hardening responsibilities" }
];

const input = document.querySelector("[data-doc-search]");
const results = document.querySelector("[data-doc-search-results]");

if (input && results) {
  let activeIndex = -1;

  const close = () => {
    results.dataset.open = "false";
    input.setAttribute("aria-expanded", "false");
    results.replaceChildren();
    activeIndex = -1;
    input.removeAttribute("aria-activedescendant");
  };

  const search = () => {
    const query = input.value.trim().toLowerCase();
    results.replaceChildren();
    activeIndex = -1;
    input.removeAttribute("aria-activedescendant");

    if (query.length < 2) {
      results.dataset.open = "false";
      input.setAttribute("aria-expanded", "false");
      return;
    }

    const matches = docs.filter((doc) => `${doc.title} ${doc.description} ${doc.keywords}`.toLowerCase().includes(query)).slice(0, 8);
    results.dataset.open = "true";
    input.setAttribute("aria-expanded", "true");

    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "doc-search-empty";
      empty.textContent = "No matching guide. Try a broader search.";
      results.append(empty);
      return;
    }

    for (const doc of matches) {
      const link = document.createElement("a");
      link.href = doc.href;
      link.id = `doc-result-${results.childElementCount}`;
      link.setAttribute("role", "option");
      const title = document.createElement("strong");
      title.textContent = doc.title;
      const description = document.createElement("small");
      description.textContent = doc.description;
      link.append(title, description);
      results.append(link);
    }
  };

  const setActive = (next) => {
    const links = [...results.querySelectorAll("a")];
    if (!links.length) return;
    activeIndex = (next + links.length) % links.length;
    links.forEach((link, index) => link.setAttribute("aria-selected", String(index === activeIndex)));
    input.setAttribute("aria-activedescendant", links[activeIndex].id);
  };

  input.addEventListener("input", search);
  input.addEventListener("keydown", (event) => {
    if (results.dataset.open !== "true") return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive(activeIndex + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(activeIndex - 1);
    } else if (event.key === "Enter" && activeIndex >= 0) {
      results.querySelectorAll("a")[activeIndex]?.click();
    } else if (event.key === "Escape") {
      close();
    }
  });
  document.addEventListener("click", (event) => {
    if (!results.contains(event.target) && event.target !== input) close();
  });
}

