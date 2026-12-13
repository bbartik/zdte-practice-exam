window.QUESTION_BANK = [
  {
    "id": "1-01",
    "domain": 0,
    "page": 12,
    "stem": "A retailer has fixed branches with managed routers, roaming laptops and browser-only kiosks that cannot install software. Which forwarding design covers the populations appropriately?",
    "options": [
      "GRE or IPsec for branches; ZCC for laptops; PAC for kiosks",
      "PAC for all three",
      "GRE for roaming laptops; ZCC for kiosks",
      "ZPA connectors for all internet traffic"
    ],
    "correct": [
      0
    ],
    "why": "Site tunnels cover network traffic, ZCC follows users and PAC covers proxy-aware kiosk traffic."
  },
  {
    "id": "1-02",
    "domain": 0,
    "page": 12,
    "stem": "A branch has a dynamic egress IP and a firewall supporting authenticated IPsec. Which option should be investigated first?",
    "options": [
      "Supported authenticated IPsec forwarding",
      "GRE requiring a fixed registered source IP",
      "ZPA Browser Access",
      "A PAC file on the firewall"
    ],
    "correct": [
      0
    ],
    "why": "Validate supported IPsec authentication and location identification rather than assuming static GRE is viable."
  },
  {
    "id": "1-03",
    "domain": 0,
    "page": 17,
    "stem": "Browser-only devices are distributed across Europe and Asia. How should the PAC strategy minimize backhaul?",
    "options": [
      "Use supported geographic proxy selection and secondary gateways",
      "Hardcode one US gateway",
      "Select the proxy by the website country",
      "Return DIRECT for all HTTPS"
    ],
    "correct": [
      0
    ],
    "why": "Select service edges for user locality and design explicit failover."
  },
  {
    "id": "1-04",
    "domain": 0,
    "page": 17,
    "stem": "A browser PAC must not explicitly permit direct internet fallback when both approved proxies fail. Which return string fits?",
    "options": [
      "PROXY p1.example:8080; PROXY p2.example:8080",
      "PROXY p1.example:8080; DIRECT",
      "DIRECT; PROXY p1.example:8080",
      "DIRECT"
    ],
    "correct": [
      0
    ],
    "why": "Omit DIRECT and test actual browser and endpoint failure behavior."
  },
  {
    "id": "1-05",
    "domain": 0,
    "page": 26,
    "stem": "Servers cannot run ZCC and use non-proxy-aware applications. How can their internet traffic be inspected?",
    "options": [
      "Supported GRE or IPsec forwarding at their gateway",
      "Browser PAC deployment",
      "ZPA app segments for public sites",
      "ZDX cloud path probes"
    ],
    "correct": [
      0
    ],
    "why": "Network forwarding does not depend on endpoint proxy support."
  },
  {
    "id": "1-06",
    "domain": 0,
    "page": 31,
    "stem": "Only Finance may send TCP 22 to a specified public SFTP host. Which design is best?",
    "options": [
      "Scope ZIA Firewall policy by service, destination and identity above the applicable deny",
      "Allow the URL category for file transfer",
      "Allow DNS for Finance",
      "Use a ZPA connector as an internet proxy"
    ],
    "correct": [
      0
    ],
    "why": "Native SFTP requires network enforcement and usable identity context."
  },
  {
    "id": "1-07",
    "domain": 0,
    "page": 31,
    "stem": "Unmanaged IoT devices should reach two public IPs on TCP 443 and 8883 only. Which design is most direct?",
    "options": [
      "Tunnel traffic to ZIA; scope firewall policy to source subnet, destinations and ports",
      "Use PAC and Cloud App Control",
      "Use URL filtering alone",
      "Create a ZPA Segment Group"
    ],
    "correct": [
      0
    ],
    "why": "IP and port restrictions require appropriate network forwarding and firewall controls."
  },
  {
    "id": "1-08",
    "domain": 0,
    "page": 40,
    "stem": "Payroll requires payroll.corp on TCP 443 only for payroll employees. Which design meets least privilege?",
    "options": [
      "Exact segment and port, reachable server group and identity-scoped access policy",
      "Entire private subnet accessible to all users",
      "Only connector group membership",
      "Wildcard segment and permanent discovery"
    ],
    "correct": [
      0
    ],
    "why": "Access policy and application boundaries enforce distinct parts of least privilege."
  },
  {
    "id": "1-09",
    "domain": 0,
    "page": 40,
    "stem": "Two apps share a hostname but use TCP 443 and 8443. A user needs 443 only. Which design is preferable?",
    "options": [
      "Explicitly restrict the authorized application segment to TCP 443",
      "Allow all ports and rely on DNS",
      "Grant access to the App Connector group",
      "Allow wildcard FQDN and all ports"
    ],
    "correct": [
      0
    ],
    "why": "Application scope includes ports, not just hostnames."
  },
  {
    "id": "1-10",
    "domain": 0,
    "page": 46,
    "stem": "A discovery pilot has revealed 30 unknown but legitimate applications. What is the next step?",
    "options": [
      "Validate owners, FQDNs and ports; create explicit segments and narrow discovery",
      "Expand discovery indefinitely",
      "Delete existing access policies",
      "Disable application logging"
    ],
    "correct": [
      0
    ],
    "why": "Discovery should lead to explicit production access rather than permanent broad access."
  },
  {
    "id": "1-11",
    "domain": 0,
    "page": 52,
    "stem": "Each connector is assumed to deliver 500 Mbps under the stated workload. Peak demand is 1.2 Gbps. Minimum N+1 connector count?",
    "options": [
      "4",
      "3",
      "2",
      "5"
    ],
    "correct": [
      0
    ],
    "why": "Three remaining connectors deliver 1.5 Gbps. Real sizing requires current vendor guidance."
  },
  {
    "id": "1-12",
    "domain": 0,
    "page": 52,
    "stem": "Two sites host different private applications and cannot reach each other's servers. What provides local redundancy?",
    "options": [
      "At least two appropriately sized connectors per site in suitable connector groups",
      "Two connectors at site A only",
      "One connector per site",
      "A single connector in a public cloud with no private routes"
    ],
    "correct": [
      0
    ],
    "why": "Redundancy must be available in each required backend reachability domain."
  },
  {
    "id": "1-13",
    "domain": 0,
    "page": 59,
    "stem": "A private application is accessible only to managed compliant devices in Finance. The identity provider authenticates all employees. What is necessary?",
    "options": [
      "A Finance identity condition",
      "A matching device posture condition",
      "A scoped application segment",
      "A discovery allow for all authenticated users"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "why": "Authentication alone is not authorization. Require identity, posture and a narrow application boundary."
  },
  {
    "id": "1-14",
    "domain": 0,
    "page": 67,
    "stem": "On-campus users should access private apps directly without ZPA while remote users still use ZPA. What is the intended architecture?",
    "options": [
      "Define reliable trusted-network detection and configure ZPA bypass on trusted networks",
      "Disable ZPA globally",
      "Install a ZIA private edge only",
      "Add a second public DNS resolver"
    ],
    "correct": [
      0
    ],
    "why": "Trusted-network classification and forwarding control enable deliberate direct access; ZPA enforcement is not retained on bypass."
  },
  {
    "id": "1-15",
    "domain": 0,
    "page": 67,
    "stem": "On-campus users need local private access without losing ZPA policy enforcement. Which approach fits?",
    "options": [
      "Deploy suitably redundant ZPA Private Service Edges and configure local selection",
      "Always bypass the applications",
      "Disable ZPA on trusted networks",
      "Configure PAC DIRECT for all private domains"
    ],
    "correct": [
      0
    ],
    "why": "A local ZPA service edge preserves the enforcement path; bypass does not."
  },
  {
    "id": "1-16",
    "domain": 0,
    "page": 72,
    "stem": "An enterprise wants consistent ZDX visibility for office and remote users. What should the design prioritize?",
    "options": [
      "Instrument representative endpoints and paths, including local and remote access paths",
      "Collect only help desk tickets",
      "Place a probe only on an application server",
      "Use ZIA firewall denies as the experience metric"
    ],
    "correct": [
      0
    ],
    "why": "Representative continuous measurements distinguish path and device differences."
  },
  {
    "id": "1-17",
    "domain": 0,
    "page": 78,
    "stem": "A SaaS application is slow only at one branch. Which evidence best separates endpoint, network and service issues?",
    "options": [
      "Device health, Web Probe and Cloud Path measurements across affected and unaffected endpoints",
      "One application uptime check from a data center",
      "Only an average organization-wide ZDX score",
      "Only an App Connector CPU metric"
    ],
    "correct": [
      0
    ],
    "why": "Correlated measures across observation points narrow the fault domain."
  },
  {
    "id": "1-18",
    "domain": 0,
    "page": 85,
    "stem": "A major service outage affects many users. What is Y Engine intended to contribute?",
    "options": [
      "Machine-assisted correlation and root cause analysis to prioritize likely contributors",
      "Automatic guaranteed repair of all WAN circuits",
      "Replacement for application owner diagnostics",
      "New ZPA access-policy creation"
    ],
    "correct": [
      0
    ],
    "why": "Machine-assisted diagnosis helps prioritize hypotheses; validate against evidence."
  },
  {
    "id": "1-19",
    "domain": 0,
    "page": 52,
    "stem": "Assume 2.5 Gbps peak and 1 Gbps usable per App Connector. How many are needed for one connector failure?",
    "options": [
      "4",
      "3",
      "2",
      "5"
    ],
    "correct": [
      0
    ],
    "why": "Four installed leave three delivering 3 Gbps; this is an illustrative sizing assumption, not a platform limit."
  },
  {
    "id": "1-20",
    "domain": 0,
    "page": 59,
    "stem": "A team proposes trusting every device on a corporate network for sensitive ZPA apps. What is the best design review response?",
    "options": [
      "Retain identity and posture requirements independently of network location",
      "Treat network location as sufficient authentication",
      "Allow all application segments on trusted networks",
      "Disable connector logging"
    ],
    "correct": [
      0
    ],
    "why": "Network trust is not equivalent to user or device authorization."
  },
  {
    "id": "2-01",
    "domain": 1,
    "page": 92,
    "stem": "Corporate and guest VLANs share one registered public egress IP. Their private source subnets are visible to ZIA. How can policies distinguish them?",
    "options": [
      "Define subnet-based sublocations under the parent location",
      "Register two identical public IP parent locations",
      "Create ZPA server groups",
      "Create separate DLP dictionaries"
    ],
    "correct": [
      0
    ],
    "why": "Sublocations differentiate source subnet populations when visibility is preserved."
  },
  {
    "id": "2-02",
    "domain": 1,
    "page": 99,
    "stem": "A branch has a GRE tunnel but remote laptops must be protected outside it. What should be added?",
    "options": [
      "ZCC forwarding profiles for roaming endpoints with appropriate trusted-network behavior",
      "A second branch GRE for every laptop",
      "A permanent PAC DIRECT result",
      "ZPA only"
    ],
    "correct": [
      0
    ],
    "why": "Client forwarding follows endpoints; coordinate behavior with network tunnels."
  },
  {
    "id": "2-03",
    "domain": 1,
    "page": 106,
    "stem": "Only Legal should reach a specific normally blocked web destination. How should the exception be implemented?",
    "options": [
      "Narrow URL allow scoped to Legal and the destination before the applicable broader block",
      "Allow the entire category for all users",
      "Disable URL filtering",
      "Add a DNS exception without checking web enforcement"
    ],
    "correct": [
      0
    ],
    "why": "Use a minimal identity and destination exception at the actual enforcement layer."
  },
  {
    "id": "2-04",
    "domain": 1,
    "page": 115,
    "stem": "Users may download from sanctioned cloud storage but may not upload. Which control directly addresses the action?",
    "options": [
      "Cloud App Control activity-specific policy",
      "DNS Control alone",
      "IP-based firewall filtering alone",
      "ZPA segment group"
    ],
    "correct": [
      0
    ],
    "why": "Supported SaaS activity controls distinguish actions within an application."
  },
  {
    "id": "2-05",
    "domain": 1,
    "page": 115,
    "stem": "A SaaS service must be allowed for approved tenants only. Which control should be evaluated?",
    "options": [
      "Supported tenant restrictions with application visibility and appropriate policy",
      "Allow all IP ranges of the SaaS vendor",
      "Allow the URL category without other controls",
      "Block all DNS for the vendor"
    ],
    "correct": [
      0
    ],
    "why": "Tenant restriction addresses account or tenant scope, not just service reachability."
  },
  {
    "id": "2-06",
    "domain": 1,
    "page": 122,
    "stem": "A custom TCP protocol must be permitted to one public destination for Engineering and denied to others. What is appropriate?",
    "options": [
      "Scoped Firewall Filtering allow above the applicable deny, with suitable forwarding and identity",
      "URL allow for Engineering",
      "Cloud App Control for all traffic",
      "DNS allow for the destination"
    ],
    "correct": [
      0
    ],
    "why": "Transport policy needs service, destination and usable identity criteria."
  },
  {
    "id": "2-07",
    "domain": 1,
    "page": 122,
    "stem": "Firewall policy blocks HTTP and HTTPS before URL controls can evaluate traffic. How can web inspection be restored without broadly allowing arbitrary services?",
    "options": [
      "Permit required web traffic at the firewall and enforce web restrictions downstream",
      "Disable all firewall rules",
      "Move URL controls into a ZPA access policy",
      "Allow all TCP and UDP ports"
    ],
    "correct": [
      0
    ],
    "why": "Preserve the intended layered enforcement path."
  },
  {
    "id": "2-08",
    "domain": 1,
    "page": 130,
    "stem": "To detect account numbers in HTTPS uploads and block matches, which elements are required?",
    "options": [
      "A suitable DLP engine",
      "A scoped DLP block policy",
      "Inspection coverage for relevant HTTPS",
      "A ZPA provisioning key"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "why": "DLP requires detection logic, enforcement and payload visibility."
  },
  {
    "id": "2-09",
    "domain": 1,
    "page": 130,
    "stem": "A DLP policy produces large volumes of false positives on legitimate forms. What is the best initial tuning action?",
    "options": [
      "Examine matched content and rule criteria; refine the engine or threshold in a test scope",
      "Globally exempt all HTTPS",
      "Remove all DLP policies",
      "Immediately block more file types"
    ],
    "correct": [
      0
    ],
    "why": "Tune the detection logic based on verified examples and preserve other protections."
  },
  {
    "id": "2-10",
    "domain": 1,
    "page": 139,
    "stem": "PAC logic returns DIRECT for isPlainHostName(host), otherwise PROXY p.example:8080. What happens for https://intranet?",
    "options": [
      "DIRECT because the hostname has no dots",
      "Proxy because the URL uses HTTPS",
      "ZPA automatically",
      "Block because the hostname is incomplete"
    ],
    "correct": [
      0
    ],
    "why": "The first matching return determines the PAC result."
  },
  {
    "id": "2-11",
    "domain": 1,
    "page": 139,
    "stem": "The PAC requirement is to bypass only example.corp and its subdomains while proxying everything else. Which condition is safest?",
    "options": [
      "host === \"example.corp\" or dnsDomainIs(host, \".example.corp\")",
      "shExpMatch(host, \"*example.corp*\")",
      "isPlainHostName(host) only",
      "url.indexOf(\"example\") >= 0"
    ],
    "correct": [
      0
    ],
    "why": "An exact match plus a dot-delimited suffix avoids unrelated lookalike hostnames."
  },
  {
    "id": "2-12",
    "domain": 1,
    "page": 146,
    "stem": "Block known malicious domains before clients establish connections. Which control best fits?",
    "options": [
      "DNS Control policy with appropriate DNS forwarding",
      "URL policy alone",
      "ZPA access policy",
      "File Type Control"
    ],
    "correct": [
      0
    ],
    "why": "DNS-layer policy can prevent resolution of prohibited domains; ensure queries are visible."
  },
  {
    "id": "2-13",
    "domain": 1,
    "page": 153,
    "stem": "Deploying a ZPA virtual App Connector requires which workflow?",
    "options": [
      "Create appropriate connector group and provisioning key, deploy and enroll VM, validate connectivity",
      "Install ZCC on VM and assign Segment Group",
      "Publish an inbound public NAT rule",
      "Create app segment and wait for VM to enroll"
    ],
    "correct": [
      0
    ],
    "why": "Connector registration and outbound service/backend connectivity are separate prerequisites."
  },
  {
    "id": "2-14",
    "domain": 1,
    "page": 160,
    "stem": "A wildcard segment includes TCP 443 and 8443. A more-specific payroll segment includes only 443, but payroll also requires 8443. What should be done?",
    "options": [
      "Explicitly add 8443 to the payroll segment and validate matching",
      "Assume wildcard ports are inherited",
      "Allow all users to access both segments",
      "Create a DNS Control rule for 8443"
    ],
    "correct": [
      0
    ],
    "why": "Specific application definitions should explicitly include required ports."
  },
  {
    "id": "2-15",
    "domain": 1,
    "page": 168,
    "stem": "HR and payroll application segments have identical authorization requirements. What is the right consolidation process?",
    "options": [
      "Review existing dependencies and policies; move appropriate segments into one Segment Group; validate effective access",
      "Duplicate each segment into both groups",
      "Merge all applications with similar names regardless of access",
      "Delete the original policies first"
    ],
    "correct": [
      0
    ],
    "why": "A segment belongs to one Segment Group; consolidation must preserve effective policy."
  },
  {
    "id": "2-16",
    "domain": 1,
    "page": 172,
    "stem": "Contractors may use a private app only when an approved posture condition passes. What is the correct policy?",
    "options": [
      "Match contractor identities, application segment or group, and required posture; validate deny behavior",
      "Allow all authenticated users and rely on login banner",
      "Use only app connector group membership",
      "Configure ZIA URL policy"
    ],
    "correct": [
      0
    ],
    "why": "ZPA Access Policy combines application and user/device context."
  },
  {
    "id": "2-17",
    "domain": 1,
    "page": 180,
    "stem": "An engineer needs HTTP response timing and network-hop latency. Which probes are relevant?",
    "options": [
      "Web Probe",
      "Cloud Path Probe",
      "DLP engine",
      "DNS security category"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "why": "Web and Cloud Path probes capture application and network performance respectively."
  },
  {
    "id": "2-18",
    "domain": 1,
    "page": 186,
    "stem": "A team wants notification only when a monitored application's performance remains poor for a meaningful interval. What is best?",
    "options": [
      "Configure the appropriate ZDX application or score alert with suitable thresholds and duration",
      "Alert on every single measurement without a threshold",
      "Disable baseline tracking",
      "Use ZPA access-policy logs as the only alert source"
    ],
    "correct": [
      0
    ],
    "why": "Threshold and duration tuning reduces transient alert noise."
  },
  {
    "id": "2-19",
    "domain": 1,
    "page": 192,
    "stem": "A 20,000-user ZCC upgrade must limit impact from incompatibility. What rollout is appropriate?",
    "options": [
      "Pilot a scoped population, validate profile behavior, then expand in rings",
      "Immediately upgrade everyone with no rollback plan",
      "Disable all forwarding until upgrade completion",
      "Assign random versions without tracking"
    ],
    "correct": [
      0
    ],
    "why": "Staged deployment and version/update controls reduce blast radius."
  },
  {
    "id": "2-20",
    "domain": 1,
    "page": 204,
    "stem": "A SIEM must correlate ZIA web policy events with ZPA access events. Which feeds and fields are appropriate?",
    "options": [
      "NSS web feed with identity, destination, action and time",
      "ZPA LSS user activity feed with application and session context",
      "Consistent timestamps and identity correlation fields",
      "ZDX CPU as the sole policy-verdict source"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "why": "NSS and LSS provide distinct access telemetry; shared fields support correlation."
  },
  {
    "id": "3-01",
    "domain": 2,
    "page": 219,
    "stem": "ZIA blocked transactions doubled, but total requests also doubled and block rate remained constant. What is the best interpretation?",
    "options": [
      "Increased volume alone does not demonstrate increased risk; inspect categories and baseline",
      "Declare a confirmed compromise",
      "Disable the firewall",
      "Assume every block is a false positive"
    ],
    "correct": [
      0
    ],
    "why": "Normalize counts against traffic volume and investigate composition."
  },
  {
    "id": "3-02",
    "domain": 2,
    "page": 219,
    "stem": "Web dashboard shows fewer transactions after a forwarding-profile change. What should be checked first?",
    "options": [
      "Whether traffic is still steered and logged as intended",
      "Whether all users stopped working",
      "Whether DLP thresholds are too low",
      "Whether ZPA server groups were deleted"
    ],
    "correct": [
      0
    ],
    "why": "A visibility change may look like reduced demand."
  },
  {
    "id": "3-03",
    "domain": 2,
    "page": 225,
    "stem": "ZPA dashboard shows successful authorization but app connection failures concentrated in one connector group. What is the next action?",
    "options": [
      "Check connector health and connector-to-app reachability in that group",
      "Broaden all access policies",
      "Disable identity federation",
      "Replace ZIA PAC globally"
    ],
    "correct": [
      0
    ],
    "why": "Authorization and backend transport are different fault domains."
  },
  {
    "id": "3-04",
    "domain": 2,
    "page": 225,
    "stem": "One App Connector is down while remaining connectors are healthy and application success remains normal. What should be done?",
    "options": [
      "Investigate the failed connector and restore redundancy before another failure",
      "Ignore indefinitely because applications still work",
      "Disable the remaining connectors",
      "Remove all application segments"
    ],
    "correct": [
      0
    ],
    "why": "Redundancy can mask a failure while reducing available capacity."
  },
  {
    "id": "3-05",
    "domain": 2,
    "page": 232,
    "stem": "ZDX shows normal Wi-Fi and device CPU, normal path latency, but slow server response across regions. What is the best initial hypothesis?",
    "options": [
      "Shared application-side service or backend issue",
      "Single user CPU overload",
      "One branch wireless problem",
      "All ZIA policies are blocking traffic"
    ],
    "correct": [
      0
    ],
    "why": "Cross-region server-response degradation points toward a common application dependency."
  },
  {
    "id": "3-06",
    "domain": 2,
    "page": 232,
    "stem": "ZDX scores are low only for one device and CPU is at 98%. Peers are healthy. What should be prioritized?",
    "options": [
      "Endpoint resource contention and device diagnostics",
      "A global service-edge outage",
      "Disabling DLP for everyone",
      "Replacing all branch tunnels"
    ],
    "correct": [
      0
    ],
    "why": "A device-specific resource anomaly is the strongest current lead."
  },
  {
    "id": "3-07",
    "domain": 2,
    "page": 239,
    "stem": "ZCC logs show authentication succeeded but the forwarding tunnel is repeatedly disconnected. What should be examined first?",
    "options": [
      "Client connectivity, forwarding profile, network reachability and service-edge selection",
      "DLP dictionary content",
      "ZPA segment names",
      "All users' group membership"
    ],
    "correct": [
      0
    ],
    "why": "Tunnel health is not proven by successful identity authentication."
  },
  {
    "id": "3-08",
    "domain": 2,
    "page": 245,
    "stem": "One ZIA edge path has elevated latency while a secondary path remains healthy. What is the safest immediate action?",
    "options": [
      "Verify path and edge evidence and use supported failover if indicated",
      "Disable SSL inspection globally",
      "Create an all-user DIRECT PAC",
      "Assume the destination is down"
    ],
    "correct": [
      0
    ],
    "why": "Target the impaired path rather than removing unrelated protections."
  },
  {
    "id": "3-09",
    "domain": 2,
    "page": 250,
    "stem": "A widespread access issue begins five minutes after an administrator changed a policy. Which evidence best supports attribution?",
    "options": [
      "Audit log change details plus matched rule and affected traffic records",
      "Only the administrator's username",
      "Only current CPU usage",
      "Only the total number of users"
    ],
    "correct": [
      0
    ],
    "why": "Audit logs establish what changed; traffic evidence tests causality."
  },
  {
    "id": "3-10",
    "domain": 2,
    "page": 255,
    "stem": "DLP incidents drop sharply after an SSL inspection exception is expanded. What is the priority?",
    "options": [
      "Verify whether the exception eliminated content visibility",
      "Declare data leakage has stopped",
      "Increase all detection thresholds",
      "Delete historical incidents"
    ],
    "correct": [
      0
    ],
    "why": "Reduced visibility may suppress detection without reducing exposure."
  },
  {
    "id": "3-11",
    "domain": 2,
    "page": 260,
    "stem": "A DLP report shows a spike in sensitive uploads to a sanctioned app from a single service account. What should be done first?",
    "options": [
      "Inspect incidents, identify workflow and destination, and compare with baseline",
      "Block all sanctioned apps immediately",
      "Assume malicious intent based on volume alone",
      "Disable DLP for service accounts"
    ],
    "correct": [
      0
    ],
    "why": "Determine whether the activity represents expected workflow or exposure."
  },
  {
    "id": "3-12",
    "domain": 2,
    "page": 266,
    "stem": "Users complain about an app but one dashboard appears healthy. What evidence approach is best?",
    "options": [
      "Establish scope and time window, correlate forwarding, policy, endpoint and app-path evidence",
      "Declare there is no problem",
      "Make a global policy change before gathering evidence",
      "Restart every connector"
    ],
    "correct": [
      0
    ],
    "why": "A single healthy aggregate does not eliminate localized faults."
  },
  {
    "id": "3-13",
    "domain": 2,
    "page": 273,
    "stem": "A high-priority broad allow rule appears to shadow a narrow block. How should policy review proceed?",
    "options": [
      "Confirm matching semantics and traffic evidence, assess dependencies, then narrow or reorder with testing",
      "Delete all broad rules without testing",
      "Assume the lower rule always wins",
      "Duplicate the narrow block at the bottom"
    ],
    "correct": [
      0
    ],
    "why": "Policy review needs effective match behavior, not visual inspection alone."
  },
  {
    "id": "3-14",
    "domain": 2,
    "page": 281,
    "stem": "A wildcard discovery rule is unused after explicit segments are deployed. What is the appropriate cleanup?",
    "options": [
      "Confirm usage and dependencies, retire the discovery rule through change control, and validate access",
      "Keep every discovery rule indefinitely",
      "Delete all explicit segments",
      "Grant all groups access to the wildcard"
    ],
    "correct": [
      0
    ],
    "why": "Retiring temporary discovery reduces exposure and preserves intentional access."
  },
  {
    "id": "4-01",
    "domain": 3,
    "page": 288,
    "stem": "Several employees report a blocked application after a change. What information should be captured first?",
    "options": [
      "Affected user, device and destination",
      "Exact timestamp and symptom",
      "Forwarding path and recent changes",
      "A proposed global bypass before gathering logs"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "why": "Scope and timeline support evidence-based diagnosis."
  },
  {
    "id": "4-02",
    "domain": 3,
    "page": 295,
    "stem": "A user reports \"internet down\" but other users work. What is the first useful distinction?",
    "options": [
      "Determine whether all destinations or one app fail, and whether traffic is forwarded",
      "Disable all URL Filtering",
      "Increase connector CPU",
      "Replace the entire IdP"
    ],
    "correct": [
      0
    ],
    "why": "Blast radius and path evidence determine the next diagnostic step."
  },
  {
    "id": "4-03",
    "domain": 3,
    "page": 302,
    "stem": "A PAC returns DIRECT for *.example.com before a more specific proxy condition for secure.example.com. Why is the secure host bypassed?",
    "options": [
      "The earlier matching return exits the function",
      "The browser evaluates the last matching return",
      "HTTPS always bypasses PAC",
      "ZIA rewrites all PAC files"
    ],
    "correct": [
      0
    ],
    "why": "PAC JavaScript return order determines the decision."
  },
  {
    "id": "4-04",
    "domain": 3,
    "page": 302,
    "stem": "A new PAC is published but one browser still uses the old behavior. What should be investigated?",
    "options": [
      "Effective PAC URL, cache, client/browser settings and actual selected proxy",
      "DLP engine dictionary",
      "ZPA server group",
      "App Connector provisioning key"
    ],
    "correct": [
      0
    ],
    "why": "Confirm which PAC is actually loaded and executed."
  },
  {
    "id": "4-05",
    "domain": 3,
    "page": 302,
    "stem": "Users in one geography time out when the primary proxy is unreachable. The PAC only returns a single PROXY. What should be fixed?",
    "options": [
      "Add supported secondary gateway behavior and validate failover",
      "Add DIRECT regardless of security requirements",
      "Disable DNS for that region",
      "Create a private application segment for the proxy"
    ],
    "correct": [
      0
    ],
    "why": "Design resilient proxy fallback consistent with the organization's failure policy."
  },
  {
    "id": "4-06",
    "domain": 3,
    "page": 309,
    "stem": "Firewall Insights records a deny and Web Insights shows no HTTP transaction. What is the most plausible interpretation?",
    "options": [
      "The earlier firewall decision prevented downstream web processing",
      "The destination necessarily denied the session",
      "URL Filtering definitely allowed it",
      "DLP definitely blocked it"
    ],
    "correct": [
      0
    ],
    "why": "Trace the earliest evidenced enforcement action."
  },
  {
    "id": "4-07",
    "domain": 3,
    "page": 309,
    "stem": "A user is blocked uploading to a SaaS app, but the URL Filtering rule allows its domain. Which evidence should be checked?",
    "options": [
      "Cloud App activity verdict and DLP logs, along with inspection visibility",
      "Only DNS responses",
      "Only the ZPA connector group",
      "Only browser history"
    ],
    "correct": [
      0
    ],
    "why": "URL access does not authorize every SaaS action or sensitive transfer."
  },
  {
    "id": "4-08",
    "domain": 3,
    "page": 309,
    "stem": "An HTTPS application works when inspection is bypassed but fails when inspection is enabled. What should be investigated before making a permanent exception?",
    "options": [
      "Certificate trust, TLS compatibility, pinning and application-specific inspection evidence",
      "Delete the entire DLP configuration",
      "Disable inspection for all users",
      "Remove all ZPA posture conditions"
    ],
    "correct": [
      0
    ],
    "why": "Diagnose the inspection compatibility issue and scope any exception narrowly."
  },
  {
    "id": "4-09",
    "domain": 3,
    "page": 309,
    "stem": "A user gets a DNS block response and never reaches the web proxy. Which policy should be traced first?",
    "options": [
      "DNS Control policy and matching domain/category",
      "ZPA app segment policy",
      "Cloud App Control upload rule",
      "DLP engine"
    ],
    "correct": [
      0
    ],
    "why": "The earliest actual denial is at DNS resolution."
  },
  {
    "id": "4-10",
    "domain": 3,
    "page": 316,
    "stem": "ZPA access logs show a deny for posture failure. Backend servers and connectors are healthy. What should be investigated?",
    "options": [
      "Device posture evaluation and policy criteria for the affected user",
      "Connector-to-app routes first",
      "ZIA GRE failover",
      "DLP thresholds"
    ],
    "correct": [
      0
    ],
    "why": "The evidence identifies authorization rather than transport failure."
  },
  {
    "id": "4-11",
    "domain": 3,
    "page": 316,
    "stem": "ZPA policy allows an app, but App Connector diagnostics show TCP connection failure to the server. What should be checked?",
    "options": [
      "Connector DNS, routing, firewall and application listener",
      "Broaden identity access",
      "Disable posture enforcement",
      "Change the internet PAC"
    ],
    "correct": [
      0
    ],
    "why": "Successful authorization does not prove backend connectivity."
  },
  {
    "id": "4-12",
    "domain": 3,
    "page": 316,
    "stem": "A private application is reachable directly but never appears in ZPA logs. What should be verified?",
    "options": [
      "ZCC forwarding, trusted-network/bypass behavior and application segment match",
      "Only access policy allow/deny order",
      "Only connector CPU",
      "Only NSS web-feed formatting"
    ],
    "correct": [
      0
    ],
    "why": "First establish whether the transaction traverses ZPA at all."
  },
  {
    "id": "4-13",
    "domain": 3,
    "page": 316,
    "stem": "A wildcard app segment works for most hosts but one specific hostname behaves differently. What is the best next step?",
    "options": [
      "Check overlapping specific segment definitions, ports, bypass and effective access policy",
      "Disable all wildcard segments immediately",
      "Assume the specific host inherits every wildcard setting",
      "Change the public internet firewall default action"
    ],
    "correct": [
      0
    ],
    "why": "Specific segment matching may change the effective access path."
  },
  {
    "id": "5-01",
    "domain": 4,
    "page": 324,
    "stem": "Sensitive files are uploaded to one unsanctioned SaaS app; downloads remain business-critical. What is the least disruptive containment?",
    "options": [
      "Target the upload activity and DLP risk while preserving required downloads",
      "Block all internet traffic for all users",
      "Bypass SSL inspection for the app",
      "Allow all uploads and only notify IT"
    ],
    "correct": [
      0
    ],
    "why": "Contain the risky action with sufficient visibility and monitor effectiveness."
  },
  {
    "id": "5-02",
    "domain": 4,
    "page": 324,
    "stem": "A newly discovered malicious domain must be denied before clients connect. Which is the most direct initial containment control?",
    "options": [
      "Scoped DNS Control block with applicable forwarding",
      "A ZPA App Connector rule",
      "A DLP dictionary for the domain name",
      "A browser-only cosmetic warning"
    ],
    "correct": [
      0
    ],
    "why": "Enforce at DNS where the risk and available visibility justify it."
  },
  {
    "id": "5-03",
    "domain": 4,
    "page": 324,
    "stem": "One compromised identity is attempting access to multiple private apps. Which response best limits exposure?",
    "options": [
      "Revoke or restrict the identity's relevant access and sessions, investigate and monitor",
      "Delete all application segments",
      "Disable all posture checks",
      "Bypass ZPA for the affected apps"
    ],
    "correct": [
      0
    ],
    "why": "Identity-focused containment is narrower than tenant-wide policy changes."
  },
  {
    "id": "5-04",
    "domain": 4,
    "page": 324,
    "stem": "An unmanaged contractor requires browser access to one private application but must not download sensitive content. Which approach should be evaluated?",
    "options": [
      "Scoped ZPA browser-based access with supported isolation and data controls",
      "Full private subnet access via a VPN",
      "Wildcard discovery for all contractors",
      "Always Bypass"
    ],
    "correct": [
      0
    ],
    "why": "Browser-based restricted access can reduce endpoint exposure; verify feature support and licensing."
  },
  {
    "id": "5-05",
    "domain": 4,
    "page": 331,
    "stem": "A ZIA block spike follows a new policy. Which information demonstrates whether containment is working?",
    "options": [
      "Matched rule and action",
      "Affected destinations and user groups",
      "Comparison against prior baseline and legitimate activity",
      "Only the count of administrators"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "why": "Measure security impact and business impact using actual verdicts."
  },
  {
    "id": "5-06",
    "domain": 4,
    "page": 331,
    "stem": "A containment rule is intended to stop one user from uploading to a specific app. Which evidence verifies the intended outcome?",
    "options": [
      "Target user's upload denied; unaffected users and allowed activities still succeed",
      "All users now receive connection timeouts",
      "The rule appears first in the UI",
      "No audit events exist"
    ],
    "correct": [
      0
    ],
    "why": "Positive and negative test cases verify scope."
  },
  {
    "id": "5-07",
    "domain": 4,
    "page": 338,
    "stem": "A temporary incident block disrupts a critical legitimate workflow. What is the best corrective action?",
    "options": [
      "Review evidence and implement a narrower, tested exception while maintaining containment",
      "Remove every security policy",
      "Keep the outage indefinitely without review",
      "Allow all activity for the entire organization"
    ],
    "correct": [
      0
    ],
    "why": "Preserve the security intent while minimizing unintended business impact."
  },
  {
    "id": "5-08",
    "domain": 4,
    "page": 338,
    "stem": "An inspection exception was added for one pinned app, but it bypasses a broad domain used by other services. What is the security concern?",
    "options": [
      "Unrelated traffic may lose threat and DLP visibility; narrow the exception",
      "Inspection exceptions automatically increase DLP visibility",
      "All private apps are now unreachable",
      "DNS forwarding must always stop"
    ],
    "correct": [
      0
    ],
    "why": "Broad bypass can create visibility and enforcement gaps."
  },
  {
    "id": "5-09",
    "domain": 4,
    "page": 338,
    "stem": "A DLP incident appears to involve an authorized business transfer. What should precede a permanent allow?",
    "options": [
      "Validate data, destination, owner and business justification; scope and document the exception",
      "Assume the alert proves theft",
      "Globally disable DLP detection",
      "Allow all uploads for the entire group"
    ],
    "correct": [
      0
    ],
    "why": "Incident investigation and narrowly justified exceptions preserve control effectiveness."
  },
  {
    "id": "5-10",
    "domain": 4,
    "page": 344,
    "stem": "After a temporary containment rule resolves an incident, how should it be managed?",
    "options": [
      "Define owner, expiration/review, rollback and prevention plan",
      "Leave it forever without documentation",
      "Delete all logs after recovery",
      "Convert it to unrestricted global access"
    ],
    "correct": [
      0
    ],
    "why": "Temporary measures need lifecycle controls."
  },
  {
    "id": "5-11",
    "domain": 4,
    "page": 344,
    "stem": "An access policy permits a wildcard application group to users who need only two apps. What preventive action is best?",
    "options": [
      "Replace broad access with specific segments and identity-scoped policies; test and monitor",
      "Increase the wildcard's port range",
      "Disable user identity checks",
      "Rely exclusively on network location"
    ],
    "correct": [
      0
    ],
    "why": "Reduce application exposure and verify actual authorization."
  },
  {
    "id": "5-12",
    "domain": 4,
    "page": 344,
    "stem": "A security team wants an incident response playbook that avoids unnecessary tenant-wide disruption. Which principles should be included?",
    "options": [
      "Targeted and reversible policy changes",
      "Evidence collection and monitoring",
      "Validated corrective and preventive actions",
      "Unrestricted permanent bypass as the default"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "why": "Containment should be scoped, observable, reversible and followed by prevention."
  },
  {
    "id": "6-01",
    "domain": 5,
    "page": 350,
    "stem": "A script reads existing ZPA application segments and updates designated segments. What permissions should be granted?",
    "options": [
      "Only required read and update permissions supported by the API role",
      "Full tenant administrator",
      "Only read permissions",
      "All ZIA and ZDX write permissions"
    ],
    "correct": [
      0
    ],
    "why": "Scope the automation identity to necessary operations and objects where supported."
  },
  {
    "id": "6-02",
    "domain": 5,
    "page": 350,
    "stem": "An automated inventory exports ZIA firewall policies weekly without changing them. What is appropriate?",
    "options": [
      "Dedicated read-only API identity with securely stored credentials",
      "Full write access so export never fails",
      "Shared human administrator credentials",
      "Anonymous public endpoint"
    ],
    "correct": [
      0
    ],
    "why": "Read-only automation follows least privilege and improves accountability."
  },
  {
    "id": "6-03",
    "domain": 5,
    "page": 350,
    "stem": "An API script updates a custom URL category used by production rules. What should be checked before applying the change?",
    "options": [
      "Current object contents and intended diff",
      "Dependencies and affected policy rules",
      "Rollback information and authorization",
      "Whether all other admins can be deleted"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "why": "Validate dependencies and reversibility before writes."
  },
  {
    "id": "6-04",
    "domain": 5,
    "page": 355,
    "stem": "An API request returns HTTP 429 during bulk inventory. What should the script do?",
    "options": [
      "Respect rate limits and retry with appropriate backoff",
      "Retry immediately in an infinite loop",
      "Rotate through unauthorized accounts",
      "Disable audit logs"
    ],
    "correct": [
      0
    ],
    "why": "Throttling requires controlled retries and rate-aware scheduling."
  },
  {
    "id": "6-05",
    "domain": 5,
    "page": 355,
    "stem": "A nightly job creates duplicate objects each time it runs. What improvement is most useful?",
    "options": [
      "Make the workflow idempotent by checking existing state before create/update",
      "Run twice as often",
      "Grant wider credentials",
      "Delete all objects before every run"
    ],
    "correct": [
      0
    ],
    "why": "Idempotency prevents repeated runs from creating unintended drift."
  },
  {
    "id": "6-06",
    "domain": 5,
    "page": 355,
    "stem": "A team must make the same validated policy-object update across many locations. What is the best efficiency method?",
    "options": [
      "Use approved API automation with input validation, dry run and change tracking",
      "Have an administrator click randomly through each object",
      "Use a global allow to avoid updates",
      "Disable policies before editing"
    ],
    "correct": [
      0
    ],
    "why": "Repeatable automation reduces manual error when validated and scoped."
  },
  {
    "id": "6-07",
    "domain": 5,
    "page": 355,
    "stem": "A script discovers unused policy objects. What should happen before deletion?",
    "options": [
      "Generate a read-only dependency and usage report for review",
      "Delete everything not used yesterday",
      "Assume object name indicates ownership",
      "Disable audit logs"
    ],
    "correct": [
      0
    ],
    "why": "Usage windows and dependencies need review before destructive changes."
  },
  {
    "id": "6-08",
    "domain": 5,
    "page": 355,
    "stem": "A deployment script writes a policy then loses connectivity before confirming outcome. What should it do on restart?",
    "options": [
      "Read current state and reconcile before attempting another write",
      "Always recreate the policy blindly",
      "Delete all related policies",
      "Assume the first write failed"
    ],
    "correct": [
      0
    ],
    "why": "Read-after-write reconciliation handles uncertain outcomes."
  },
  {
    "id": "6-09",
    "domain": 5,
    "page": 350,
    "stem": "The security team wants automation credentials protected and attributable. Which practices are suitable?",
    "options": [
      "Use a dedicated service identity",
      "Store secrets securely and rotate as appropriate",
      "Log and review automation actions",
      "Embed permanent admin credentials in a public repository"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "why": "Dedicated identities and secret handling reduce compromise and improve accountability."
  },
  {
    "id": "6-10",
    "domain": 5,
    "page": 355,
    "stem": "An engineer wants to update a single category object without altering associated rule order. Which method is preferable?",
    "options": [
      "Use the supported API operation for that object and validate affected policy behavior",
      "Replace the entire policy set",
      "Grant every API permission and recreate rules",
      "Use a broad emergency bypass"
    ],
    "correct": [
      0
    ],
    "why": "Targeted object updates minimize side effects."
  },
  {
    "id": "6-11",
    "domain": 5,
    "page": 355,
    "stem": "An automation process detects a large unexpected policy diff. What is the best safe response?",
    "options": [
      "Stop before write, surface the diff for review and require appropriate approval",
      "Apply it automatically because automation is faster",
      "Delete the baseline",
      "Ignore the difference and repeat until successful"
    ],
    "correct": [
      0
    ],
    "why": "Guardrails should prevent unreviewed high-impact changes."
  },
  {
    "id": "1-21",
    "domain": 0,
    "page": 12,
    "stem": "A branch tunnels all traffic through ZIA, but ZCC-enabled laptops must retain user-aware policy when roaming. What is the key design requirement?",
    "options": [
      "Coordinate ZCC forwarding profiles, trusted networks and site forwarding so traffic follows the intended path without duplicate steering",
      "Disable all authentication on the site tunnel",
      "Force an explicit PAC proxy on every application even when ZCC is active",
      "Use only the ZPA access policy for both populations"
    ],
    "correct": [
      0
    ],
    "why": "A hybrid architecture requires an explicit path and identity strategy for each network state."
  },
  {
    "id": "1-22",
    "domain": 0,
    "page": 17,
    "stem": "Two PAC gateway entries are returned, then DIRECT. What security outcome must be explicitly approved?",
    "options": [
      "If neither proxy can be used, proxy-aware traffic may attempt direct access",
      "All connections necessarily fail closed",
      "DIRECT sends traffic to the secondary Zscaler edge",
      "DNS Control is guaranteed to block all direct traffic"
    ],
    "correct": [
      0
    ],
    "why": "DIRECT is an explicit non-proxy fallback; other endpoint controls may independently restrict it."
  },
  {
    "id": "1-23",
    "domain": 0,
    "page": 26,
    "stem": "A cloud workload can use an HTTP proxy and only requires web traffic inspection. The network team cannot establish a site tunnel. Which alternative is most appropriate?",
    "options": [
      "Configure the workload's supported explicit web proxy and appropriate ZIA authentication/location context",
      "Use a ZPA App Connector as the proxy",
      "Install a browser PAC on an unrelated desktop",
      "Use ZDX as a traffic forwarder"
    ],
    "correct": [
      0
    ],
    "why": "Explicit proxying can be suitable for proxy-aware HTTP workloads; it is not a universal IP forwarding mechanism."
  },
  {
    "id": "1-24",
    "domain": 0,
    "page": 46,
    "stem": "Discovery should identify previously unknown private applications for a pilot group. Which two safeguards are most important?",
    "options": [
      "Limit discovery access to the intended users and application scope",
      "Review discovered services and convert them to explicit authorized segments",
      "Allow all private IP ranges permanently for every user",
      "Disable audit and activity logging"
    ],
    "correct": [
      0,
      1
    ],
    "why": "Constrained discovery and a retirement plan prevent the discovery phase from becoming broad production access."
  },
  {
    "id": "1-25",
    "domain": 0,
    "page": 52,
    "stem": "A connector group has three 1 Gbps usable connectors. A site needs 2.1 Gbps even during maintenance of one connector. What change is necessary?",
    "options": [
      "Add at least one connector of the stated capacity and validate load distribution",
      "Increase the number of Segment Groups",
      "Keep three because their normal capacity is 3 Gbps",
      "Deploy a ZIA NSS VM"
    ],
    "correct": [
      0
    ],
    "why": "Two surviving connectors provide only 2 Gbps. Four installed meet the assumed N+1 requirement."
  },
  {
    "id": "1-26",
    "domain": 0,
    "page": 59,
    "stem": "A customer wants an app available to a managed laptop but denied to the same user on a noncompliant laptop. What validates enforcement most directly?",
    "options": [
      "Test the same user against the same application from both posture states and inspect effective policy verdicts",
      "Confirm the identity provider lists the user",
      "Verify the connector CPU is below 50%",
      "Inspect only the list of configured posture profiles"
    ],
    "correct": [
      0
    ],
    "why": "Positive and negative tests with one variable changed demonstrate effective posture-based authorization."
  },
  {
    "id": "1-27",
    "domain": 0,
    "page": 78,
    "stem": "A remote office and a headquarters office use the same SaaS service. Only the remote office reports slow performance. How should ZDX monitoring be designed?",
    "options": [
      "Collect comparable application and path probes continuously from both populations and correlate device metrics",
      "Run one probe at headquarters only after each incident",
      "Use DLP incidents as a measure of latency",
      "Compare only global application availability"
    ],
    "correct": [
      0
    ],
    "why": "Continuous measurements from affected and control cohorts help isolate locality and timing."
  },
  {
    "id": "2-21",
    "domain": 1,
    "page": 92,
    "stem": "A parent location has a specific policy for its guest sublocation. After source NAT before tunnel ingress, all guests appear to ZIA under the same source address as staff. What is the key problem?",
    "options": [
      "The source-address information required for subnet-based classification is lost",
      "The location needs a DLP engine",
      "The guest subnet needs a ZPA Server Group",
      "The PAC must return DIRECT for all guests"
    ],
    "correct": [
      0
    ],
    "why": "Sublocation matching requires that the distinguishing source information survive forwarding."
  },
  {
    "id": "2-22",
    "domain": 1,
    "page": 106,
    "stem": "A narrow web exception was created below an earlier matching block. The user still receives the same block verdict. What is the next step?",
    "options": [
      "Inspect effective policy ordering and rank constraints, then place the exception in a position that can match",
      "Add the same exception at the end again",
      "Disable the user's ZCC service",
      "Change the ZPA application port"
    ],
    "correct": [
      0
    ],
    "why": "An earlier terminal match can prevent the later exception from taking effect."
  },
  {
    "id": "2-23",
    "domain": 1,
    "page": 115,
    "stem": "An SSL inspection exception makes a SaaS application's traffic opaque. Which two desired controls may no longer have sufficient context?",
    "options": [
      "Supported application activity restrictions requiring visibility",
      "Inline DLP inspection of encrypted uploads",
      "Basic destination IP firewall matching",
      "Basic site tunnel reachability"
    ],
    "correct": [
      0,
      1
    ],
    "why": "Content and application-layer controls may need decrypted traffic; network-layer matching can still be possible."
  },
  {
    "id": "2-24",
    "domain": 1,
    "page": 139,
    "stem": "The PAC logic is: if (dnsDomainIs(host, \".corp.example\")) return \"DIRECT\"; return \"PROXY proxy.example:8080\"; What is the result for host corp.example?",
    "options": [
      "PROXY, because the dot-prefixed suffix does not match the bare domain",
      "DIRECT, because it automatically matches the bare domain",
      "DIRECT, because corp is an internal name",
      "The function cannot evaluate FQDNs"
    ],
    "correct": [
      0
    ],
    "why": "Explicitly test the apex hostname in addition to its dot-prefixed suffix."
  },
  {
    "id": "2-25",
    "domain": 1,
    "page": 160,
    "stem": "An application team moves a private service to a new server name and TCP port. What should be updated for ZPA access?",
    "options": [
      "The app segment definition and appropriate backend mapping, then verify access policy and connector reachability",
      "Only the ZCC update schedule",
      "Only the ZIA DNS Security policy",
      "Only the connector's provisioning key"
    ],
    "correct": [
      0
    ],
    "why": "Application definition, backend reachability and effective authorization must agree."
  },
  {
    "id": "2-26",
    "domain": 1,
    "page": 172,
    "stem": "A user is in both a broad allow group and a restricted group. A sensitive app must deny restricted users even if another membership would allow access. What is the implementation priority?",
    "options": [
      "Design the effective access rules and ordering to enforce the intended denial; test overlapping group membership",
      "Rely on the alphabetic order of group names",
      "Use a larger App Connector",
      "Assume every allow and deny is automatically combined by the strictest action"
    ],
    "correct": [
      0
    ],
    "why": "Verify effective policy evaluation for overlapping identities rather than assuming conflict behavior."
  },
  {
    "id": "2-27",
    "domain": 1,
    "page": 210,
    "stem": "A SIEM engineer wants to correlate ZPA access denials with connector failures. What should the log design prioritize?",
    "options": [
      "Relevant user activity and connector status events with timestamps, identifiers, application and failure context",
      "Only aggregate ZDX scores",
      "Only NSS web logs",
      "Only the administrator's audit history"
    ],
    "correct": [
      0
    ],
    "why": "Distinct user and connector telemetry supports authorization-versus-reachability diagnosis."
  },
  {
    "id": "3-15",
    "domain": 2,
    "page": 219,
    "stem": "Threat blocks increase while traffic volume stays constant. Which is the strongest next analytical step?",
    "options": [
      "Break down detections by threat, destination, users and time to identify concentration and changes",
      "Immediately block every user",
      "Assume the rise is only caused by a new dashboard version",
      "Compare only total bytes transferred"
    ],
    "correct": [
      0
    ],
    "why": "Normalized increases deserve investigation into the composition and affected population."
  },
  {
    "id": "3-16",
    "domain": 2,
    "page": 225,
    "stem": "ZPA connector status is healthy, but private app access denials increased after a directory change. Where should triage start?",
    "options": [
      "Compare identity attributes and group synchronization with effective access-policy matches",
      "Replace all connectors",
      "Disable forwarding at every location",
      "Tune ZDX score thresholds"
    ],
    "correct": [
      0
    ],
    "why": "Connector health does not establish identity-policy authorization."
  },
  {
    "id": "3-17",
    "domain": 2,
    "page": 232,
    "stem": "A ZDX score drop corresponds to high packet loss on the first network hop for users on one Wi-Fi network. What is the best initial escalation?",
    "options": [
      "Local wireless or access-network support with affected endpoint/path evidence",
      "Global SaaS application support",
      "Identity provider support",
      "DLP operations"
    ],
    "correct": [
      0
    ],
    "why": "Localized first-hop loss indicates a local path issue rather than a shared remote service."
  },
  {
    "id": "3-18",
    "domain": 2,
    "page": 239,
    "stem": "ZCC devices unexpectedly classify themselves as trusted while connected to home networks. What operational risk should be assessed first?",
    "options": [
      "Whether the trust criteria falsely match and cause unintended forwarding or bypass behavior",
      "Whether all connector provisioning keys expired",
      "Whether the web dashboard retention changed",
      "Whether DNS policies are sorted alphabetically"
    ],
    "correct": [
      0
    ],
    "why": "False trusted-network classification can change forwarding and enforcement outside intended locations."
  },
  {
    "id": "3-19",
    "domain": 2,
    "page": 250,
    "stem": "An audit record shows a rule edit, but traffic logs prove the edited rule never matched affected users. What conclusion is justified?",
    "options": [
      "The timing alone does not establish causation; continue tracing the actual matching policy",
      "The edited rule is certainly the root cause",
      "Delete all rules created by that administrator",
      "The problem is necessarily external to Zscaler"
    ],
    "correct": [
      0
    ],
    "why": "Correlate audit changes with actual effective decisions before attributing an incident."
  },
  {
    "id": "3-20",
    "domain": 2,
    "page": 281,
    "stem": "A Segment Group contains unrelated apps with distinct business owners and access requirements. Which review finding is most important?",
    "options": [
      "Consolidation may have expanded authorization; validate effective group-based access and split where needed",
      "The group name is too short",
      "Each segment must be duplicated into every group",
      "Grouping only affects dashboards and can never affect policy"
    ],
    "correct": [
      0
    ],
    "why": "Group membership can influence effective access; review by entitlement requirements."
  },
  {
    "id": "4-14",
    "domain": 3,
    "page": 302,
    "stem": "A PAC exception uses shExpMatch(host, \"*partner.example*\"). Which problem does this introduce?",
    "options": [
      "Unrelated names containing the substring may bypass the proxy",
      "Only the exact partner.example hostname can match",
      "The condition necessarily forces all traffic through ZPA",
      "The condition disables DNS"
    ],
    "correct": [
      0
    ],
    "why": "Broad substring matching can catch lookalike domains."
  },
  {
    "id": "4-15",
    "domain": 3,
    "page": 309,
    "stem": "A user receives no block page. Logs show no corresponding ZIA transaction and the browser times out. What is the best first troubleshooting step?",
    "options": [
      "Verify actual forwarding, DNS and path reachability before assuming a web policy block",
      "Change the block-page template",
      "Add a URL allow for the user without checking logs",
      "Disable every SSL inspection rule"
    ],
    "correct": [
      0
    ],
    "why": "A timeout and absence of logs may indicate traffic never reached the expected enforcement point."
  },
  {
    "id": "4-16",
    "domain": 3,
    "page": 316,
    "stem": "Users can reach one app through a connector group but another app in the same group fails after a server DNS change. What test is most useful?",
    "options": [
      "Resolve the failing app from the relevant connector and verify its TCP listener and route",
      "Disable the global ZPA default deny",
      "Move every user to a new identity group",
      "Increase the ZIA proxy timeout globally"
    ],
    "correct": [
      0
    ],
    "why": "Shared connector health does not prove per-app DNS and backend connectivity."
  },
  {
    "id": "4-17",
    "domain": 3,
    "page": 316,
    "stem": "A ZPA app becomes inaccessible only on campus, while the same user and device work remotely. Which comparison is most useful?",
    "options": [
      "Trusted-network classification, forwarding/bypass result and direct versus ZPA path reachability",
      "All DLP engine settings",
      "Only the ZIA NSS output format",
      "The user's password expiration alone"
    ],
    "correct": [
      0
    ],
    "why": "The network state changes the access path and may alter which control or route applies."
  },
  {
    "id": "5-13",
    "domain": 4,
    "page": 324,
    "stem": "An incident requires immediate containment of a known malicious public IP used by non-web traffic. What is the most direct ZIA control?",
    "options": [
      "Targeted Firewall Filtering block for the destination and relevant traffic",
      "URL category alone",
      "Cloud App Control upload action",
      "ZPA Segment Group membership"
    ],
    "correct": [
      0
    ],
    "why": "Non-web traffic to an IP requires a network-layer enforcement control."
  },
  {
    "id": "5-14",
    "domain": 4,
    "page": 331,
    "stem": "A policy block is deployed to contain unauthorized uploads. Which two follow-up tests verify precision?",
    "options": [
      "The prohibited upload fails for the targeted user or group",
      "Required permitted downloads and other authorized workflows still work",
      "All internet connectivity is stopped",
      "The user cannot authenticate to any private application"
    ],
    "correct": [
      0,
      1
    ],
    "why": "Verify both the intended security outcome and absence of unintended collateral impact."
  },
  {
    "id": "5-15",
    "domain": 4,
    "page": 338,
    "stem": "A user claims that a DLP block is a false positive, but the incident contains potentially sensitive content. What should the responder do?",
    "options": [
      "Review authorized incident evidence and business context before tuning a narrowly scoped exception",
      "Automatically allow every upload by the user",
      "Remove the detection engine without investigation",
      "Send the raw sensitive file to a public ticket system"
    ],
    "correct": [
      0
    ],
    "why": "Validate the content match and business authorization while protecting incident evidence."
  },
  {
    "id": "5-16",
    "domain": 4,
    "page": 344,
    "stem": "A temporary DNS containment exception is no longer needed. What change process is most appropriate?",
    "options": [
      "Remove it through documented change control and validate restored security behavior",
      "Leave it forever because removal has risk",
      "Delete unrelated DNS policies simultaneously",
      "Erase historical event logs"
    ],
    "correct": [
      0
    ],
    "why": "Time-bounded exceptions need review, removal and post-change validation."
  },
  {
    "id": "6-12",
    "domain": 5,
    "page": 350,
    "stem": "An automation job must read ZIA policy data and update ZPA segments only. How should its API authority be designed?",
    "options": [
      "Grant only required ZIA read and ZPA read/write operations, using scoped identities or roles as supported",
      "Grant ZIA and ZPA full administration by default",
      "Use a shared human account with all permissions",
      "Grant ZDX administration to make the APIs interoperable"
    ],
    "correct": [
      0
    ],
    "why": "Separate required actions by service and minimize permissions; use supported scope controls."
  },
  {
    "id": "6-13",
    "domain": 5,
    "page": 355,
    "stem": "A bulk update job identifies three invalid objects before committing changes. What is the safest efficiency improvement?",
    "options": [
      "Validate the complete input set and dependencies before writes, then stage changes and record outcomes",
      "Skip validation and apply the remaining updates without recording failures",
      "Disable API rate limits by using shared admin accounts",
      "Delete all objects and recreate them every run"
    ],
    "correct": [
      0
    ],
    "why": "Preflight checks, staged execution and reporting improve reliability and reduce partial-change risk."
  }
];
